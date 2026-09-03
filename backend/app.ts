import express from "express";
import userRouter from "./src/routes/usersRoutes";
import morgan from "morgan";

class App {
    app: express.Application;
    
    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(morgan("dev"));
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    routes() {
        this.app.use("/users", userRouter);
    }
}


export default new App().app;