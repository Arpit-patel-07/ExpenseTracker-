import { Sequelize } from "sequelize";
import config from "./config.js";

const {name, user, password, host, port, dialect} = config.db;

const sequelize = new Sequelize(
  name,
  user,
  password,
  {
    host,
    port,
    dialect,
    logging: false,
  });

export default sequelize;
