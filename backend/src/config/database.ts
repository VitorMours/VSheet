import { Options } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelizeConfig: Options = {
  dialect: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.POSTGRES_DB || "dev_db",
  username: process.env.POSTGRES_USER || "dev_user",
  password: process.env.POSTGRES_PASSWORD || "dev_password",
  logging: process.env.NODE_ENV === "development" ? console.log : false,
  define: {
    timestamps: true,
    underscored: true, // Converte camelCase para snake_case no Postgres
  },
};