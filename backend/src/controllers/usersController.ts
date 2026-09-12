import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/userModel";
import Auth from "../models/authModel";


class UserController {
    async index(req: Request, res: Response) {
        try{
            const result = await User.findAll();
            return res.status(200).json(result);
        }catch(error){
            console.log(error)
            return res.status(500).json({ message: "Erro ao buscar usuários." });
        }
    }

    async show(req: Request, res: Response) {
        try{
            const id: string | string[] = req.params.id;
            const user = await User.findByPk(String(id));
            
            if(!user) {
                return res.status(404).json({message: "Usuario nao encontrado"});
            }

            return res.status(200).json(user);

        }catch(error){
            console.log(error);
            return res.status(500).json({ message: "Erro ao buscar usuário." });
        }
    }

    async store(req: Request, res: Response) {
        try{
            const { firstName, lastName, email, password } = req.body;

            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({ message: "firstName, lastName, email and password are required" });
            }

            const existingUser = await User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(409).json({ message: "User already exists" });
            }

            const user = await User.create({ firstName, lastName, email });
            const hash = await bcrypt.hash(password, 10);

            await Auth.create({ userId: user.id, hash });

            return res.status(201).json({
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
            });
        }catch(error){
            console.log(error)
            return res.status(500).json({ message: "Erro ao criar usuário." });
        }
    }

    async update(req: Request, res:Response) {
        try{
            const id: string | string[] = req.params.id;
            const data = req.body;
            const user = await User.findByPk(String(id));
            
            if(!user) {
                return res.status(404).json({message: "Usuario nao encontrado"});
            }
            
            await user.update(data);
            return res.status(200).json(user);  
            
        }catch(error){
            console.log(error)
            return res.status(500).json({ message: "Erro ao criar usuário." });
        }
    }

    async delete(req: Request, res:Response) {
        try{
            const id: string | string[] = req.params.id;
            const user = await User.findByPk(String(id));
            
            if(!user) {
                return res.status(404).json({message: "Usuario nao encontrado"});
            }
            
            await user.destroy();
            return res.status(200).json({message: "Usuario deletado com sucesso"});

        }catch(error){
            console.log(error)
            return res.status(500).json({ message: "Erro ao criar usuário." });
        }
    }
}

export default new UserController();