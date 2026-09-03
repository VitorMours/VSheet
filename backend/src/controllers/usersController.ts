import { Request, Response } from "express";
import User from "../models/userModel";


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

    async store(req: Request, res: Response) {
        
    }
}

export default new UserController();