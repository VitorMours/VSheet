import { Options } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export default function getDatabaseConfig(): Options {
  if (process.env.NODE_ENV === "production") {
    return {
      dialect: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.POSTGRES_DB || "dev_db",
      username: process.env.POSTGRES_USER || "dev_user",
      password: process.env.POSTGRES_PASSWORD || "dev_password",
      define: {
        timestamps: true,
        underscored: false, // Converte camelCase para snake_case no Postgres
      }
    };

  } else if (process.env.NODE_ENV === "test") {
    return {
      dialect: "sqlite",
      storage: ":memory:",
      logging: false,
      define: {
        timestamps: true,
        underscored: false,
      },
    };

  } else {
    return {
      dialect: "sqlite",
      storage: process.env.SQLITE_STORAGE || "./database.sqlite",
      logging: console.log,
      define: {
        timestamps: true,
        underscored: false,
      },
    };
  }
}
