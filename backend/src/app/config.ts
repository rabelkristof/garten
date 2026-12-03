import "dotenv/config";

class Config {
  #db: {
    host: string;
    user: string;
    password: string;
    database: string;
  };
  #secret: string;

  constructor() {
    if (!process.env.POSTGRES_HOST) {
      throw new Error("Database host not set!");
    }
    if (!process.env.POSTGRES_USER) {
      throw new Error("Database user not set!");
    }
    if (!process.env.POSTGRES_PASSWORD) {
      throw new Error("Database password not set!");
    }
    if (!process.env.POSTGRES_DB) {
      throw new Error("Database not set!");
    }
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT secret not set!");
    }

    this.#db = {
      host: process.env.POSTGRES_HOST,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    };
    this.#secret = process.env.JWT_SECRET;
  }

  get db() {
    return this.#db;
  }

  get secret() {
    return this.#secret;
  }
}

export const config = new Config();
