import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { handleTaskError } from "./handleTaskError";
import { DeleteTaskUseCase } from "../../../domain/ports/input/DeleteTaskUseCase";

export class DeleteTaskController {
  constructor(private readonly deleteTaskUseCase: DeleteTaskUseCase) {}

  async handle(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const uuid = String(req.params.uuid);
      await this.deleteTaskUseCase.execute(uuid, req.user!.uuid);
      return res.status(200).json({ message: "Task deletada" });
    } catch (error: unknown) {
      return handleTaskError(error, res);
    }
  }
}
