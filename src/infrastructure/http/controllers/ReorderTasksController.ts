import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { handleTaskError } from "./handleTaskError";
import { ReorderTasksUseCase } from "../../../domain/ports/input/ReorderTasksUseCase";

export class ReorderTasksController {
  constructor(private readonly reorderTasksUseCase: ReorderTasksUseCase) {}

  async handle(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const teamUUID = String(req.params.teamUUID);
      const items = req.body; // expect array of { uuid, status?, position? }

      await this.reorderTasksUseCase.execute(teamUUID, req.user!.uuid, items);

      return res.status(200).json({ message: "Tasks reordenadas" });
    } catch (error: unknown) {
      return handleTaskError(error, res);
    }
  }
}
