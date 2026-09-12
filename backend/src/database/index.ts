import { Model, ModelStatic, Sequelize } from "sequelize";
import getDatabaseConfig from "../config/database";
import User from "../models/userModel";
import Auth from "../models/authModel";

interface CustomModelStatic extends ModelStatic<Model>{
    initialize(sequelize: Sequelize): void;
    associate?(models: Record<string, any>): void;
}

const models: CustomModelStatic[] = [User, Auth];

export const connection = new Sequelize(getDatabaseConfig());

models.forEach((model) => model.initialize(connection));
models.forEach((model) => {
  if (typeof model.associate === "function") {
    model.associate(connection.models);
  }
});

export async function assertDatabaseConnection(): Promise<void> {
  try {
    await connection.authenticate();
    console.log("Banco de dados conectado com sucesso via Docker.");
  } catch (error) {
    console.error("Não foi possível conectar ao banco de dados:", error);
    process.exit(1);
  }
}


