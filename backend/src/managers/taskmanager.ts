import db from "../db/db.js";
import { Task } from "../types/task.js";

export class TaskManager {
  async getTask(taskId: number, requesterId: number): Promise<Task | undefined> {
    const task = await db.query.tasks.findFirst({
      where: {
        column: {
          project: {
            members: {
              id: requesterId,
            },
          },
        },
        id: taskId,
      },
      with: {
        creator: {
          columns: {
            id: true,
            username: true,
            profilePicture: true,
          },
        },
        labels: {
          columns: {
            id: true,
            name: true,
          },
        },
        assignees: {
          columns: {
            id: true,
            username: true,
            profilePicture: true,
          },
        },
      },
    });

    return task;
  }
}
