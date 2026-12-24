import sequelize from "../config/database.js";
import User from "./user.js";

const db = {sequelize, User};

export default db;
