import app from "./app";
import { assertDatabaseConnection } from "./src/database";

const port: string = process.env.PORT || "3000";

async function startServer(): Promise<void> {
    await assertDatabaseConnection();
    app.listen(port, () => {
        console.log(`Servidor rodando na porta: ${port}`);
    });
}

startServer();



