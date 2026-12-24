import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { handleTaskError } from "./handleTaskError";
import { GetTeamTasksUseCase } from "../../../domain/ports/input/GetTeamTasksUseCase";

export class GetTeamTasksController {
  constructor(private readonly getTeamTasksUseCase: GetTeamTasksUseCase) {}

  async handle(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const teamUUID = String(req.params.teamUUID);
      const tasks = await this.getTeamTasksUseCase.execute(teamUUID, req.user!.uuid);
      return res.status(200).json(tasks.map((t) => ({
        uuid: t.getUUID(),
        title: t.getTitle(),
        description: t.getDescription(),
        tag: t.getTag(),
        priority: t.getPriority(),
        assigneeUUID: t.getAssigneeUUID(),
        status: t.getStatus(),
        position: t.getPosition(),
        teamUUID: t.getTeamUUID()
      })));
    } catch (error: unknown) {
      return handleTaskError(error, res);
    }
  }
}
