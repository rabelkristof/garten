import app from "./app.js";
import accountRouter from "../routes/account.js";
import projectRouter from "../routes/project.js";
import taskRouter from "../routes/tasks.js";
import { handleError } from "../middleware/error.js";

app.use(accountRouter);
app.use(projectRouter);
app.use(taskRouter);

app.use(handleError);
app.listen(3000, "0.0.0.0");
