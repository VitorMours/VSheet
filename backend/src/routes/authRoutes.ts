import { Router } from "express";
import AuthController from "../controllers/authController";
import authMiddleware from "../middlewares/headerMiddleware";

const authRouter: Router = Router();

authRouter.post("/register", AuthController.register);
authRouter.post("/login", AuthController.login);
authRouter.post("/verify", authMiddleware, AuthController.verify);

export default authRouter;