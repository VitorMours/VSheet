import { Router } from "express";
import UserController from "../controllers/usersController";

const userRouter: Router = Router();

userRouter.get("/", UserController.index);
userRouter.post("/", UserController.store);

export default userRouter;