import { Request, Response } from "express";
import User from "../models/userModel";
import Auth from "../models/authModel";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/auth";

class AuthController {

    async register(req: Request, res: Response) {
        try {
            const { firstName, lastName, email, password } = req.body;

            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({ message: 'firstName, lastName, email and password are required' });
            }

            const existingUser = await User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(409).json({ message: 'User already exists' });
            }

            const user = await User.create({
                firstName,
                lastName,
                email,
            });

            const hash = await bcrypt.hash(password, 10);
            await Auth.create({
                userId: user.id,
                hash,
            });

            return res.status(201).json({
                message: 'User created successfully',
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                }
            });
        } catch (error) {
            return res.status(500).json({ error });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ message: 'Email and password are required' });
            }

            const user = await User.findOne({ where: { email: email } });
            if (!user) {
                return res.status(400).json({ message: 'User does not exists' });
            }

            const credential = await Auth.findOne({ where: { userId: user.id } });
            if (!credential) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const passwordCorrect = await bcrypt.compare(password, credential.hash);
            if (!passwordCorrect) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const payload = {
                sub: user.id,
                email: user.email,
            };

            const token = jwt.sign(payload, JWT_SECRET, {
                expiresIn: JWT_EXPIRES_IN,
                algorithm: 'HS256',
            });

            return res.json({
                access_token: token,
                token_type: 'Bearer',
                expires_in: 3600,
            });

        } catch (error) {
            return res.status(500).json({ "error": error })
        }
    }


    async verify(req: Request, res: Response) {
        try {
            const userId = Number((req as any).user?.id);

            if (!userId || Number.isNaN(userId)) {
                return res.status(401).json({ message: "Invalid token payload" });
            }

            const user = await User.findByPk(userId, {
                attributes: ["id", "firstName", "lastName", "email"],
            });

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            return res.json({ valid: true, user });
        } catch (error: any) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
    }

}

export default new AuthController();