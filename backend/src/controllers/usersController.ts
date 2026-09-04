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
            const data = req.body;
            const user = User.create(data);
            return res.status(201).json(user)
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