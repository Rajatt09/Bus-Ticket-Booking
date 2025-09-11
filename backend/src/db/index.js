import { DB_NAME } from "../constants.js";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
});

await sequelize.sync({ alter: true });

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Postgres connection error : ", error);
    process.exit(1);
  }
};

export { sequelize, connectDB };
