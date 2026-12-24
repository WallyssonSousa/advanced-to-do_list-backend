import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { handleTaskError } from "./handleTaskError";
import { UpdateTaskUseCase } from "../../../domain/ports/input/UpdateTaskUseCase";

export class UpdateTaskController {
  constructor(private readonly updateTaskUseCase: UpdateTaskUseCase) {}

  async handle(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const uuid = String(req.params.uuid);
      const payload = req.body;

      await this.updateTaskUseCase.execute({ ...payload, uuid, userUUID: req.user!.uuid });

      return res.status(200).json({ message: "Task atualizada" });
    } catch (error: unknown) {
      return handleTaskError(error, res);
    }
  }
}
