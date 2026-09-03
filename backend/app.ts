import express from "express";
import userRouter from "./src/routes/usersRoutes";

class App {
    app: express.Application;
    
    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    routes() {
        this.app.use("users", userRouter);
    }
}


export default new App().app;