import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { handleTaskError } from "./handleTaskError";
import { CreateTaskUseCase } from "../../../domain/ports/input/CreateTaskUseCase";

export class CreateTaskController {
  constructor(private readonly createTaskUseCase: CreateTaskUseCase) {}

  async handle(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const { title, description, tag, priority, assigneeUUID, position } = req.body;
      const teamUUID = String(req.params.teamUUID);

      await this.createTaskUseCase.execute({
        teamUUID,
        userUUID: req.user!.uuid,
        title,
        description,
        tag,
        priority,
        assigneeUUID,
        position,
      });

      return res.status(201).json({ message: "Task criada" });
    } catch (error: unknown) {
      return handleTaskError(error, res);
    }
  }
}
