import { Request, Response } from "express";

class UserController {
    public index(req: Request, res: Response) {
        try{
            return res.status(200).json();
        }catch(error){}
            return res.status(500).json({ message: "Erro ao buscar usuários." }
        );
    }

    public store(req: Request, res: Response) {
        
    }
}

export default new UserController();