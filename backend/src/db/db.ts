import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./relations.js";
import { config } from "../app/config.js";

const db = drizzle({
  connection: {
    host: config.db.host,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
  },
  relations,
});

export default db;
