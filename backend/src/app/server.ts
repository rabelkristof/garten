import app from "./app.js";
import authRouter from "../routes/auth.js";
import { handleError } from "../middleware/error.js";

app.use(authRouter);

app.use(handleError);
app.listen(3000, "0.0.0.0");
