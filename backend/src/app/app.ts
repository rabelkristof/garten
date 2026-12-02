import express from "express";
import "zod/compile";

const app = express();
app.use(express.json());

export default app;
