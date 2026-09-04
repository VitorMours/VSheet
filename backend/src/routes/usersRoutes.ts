import { Router } from "express";
import UserController from "../controllers/usersController";

const userRouter: Router = Router();

userRouter.get("/", UserController.index);
userRouter.post("/", UserController.store);
userRouter.patch("/:id", UserController.update);
userRouter.delete("/:id", UserController.delete);
userRouter.get("/:id", UserController.show);

export default userRouter;