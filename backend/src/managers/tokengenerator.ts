import jwt from "jsonwebtoken";
import { config } from "../app/config.js";

export class TokenGenerator {
  static createToken(content: object): string {
    return jwt.sign(content, config.secret, { expiresIn: "1 week" });
  }
}
