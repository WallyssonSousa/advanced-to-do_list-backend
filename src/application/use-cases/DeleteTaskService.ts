import { DeleteTaskUseCase } from "../../domain/ports/input/DeleteTaskUseCase";
import { TaskRepositoryPort } from "../../domain/ports/output/TaskRepositoryPort";
import { TeamRepositoryPort } from "../../domain/ports/output/TeamRepositoryPort";
import { assertTeamMember } from "../utils/assertTeamMember";

export class DeleteTaskService implements DeleteTaskUseCase {
  constructor(
    private readonly taskRepository: TaskRepositoryPort,
    private readonly teamRepository: TeamRepositoryPort
  ) {}

  async execute(uuid: string, userUUID: string): Promise<void> {
    const existing = await this.taskRepository.findByUUID(uuid);
    if (!existing) throw new Error("Task not found");

    await assertTeamMember(this.teamRepository, userUUID, existing.getTeamUUID());

    await this.taskRepository.delete(uuid);
  }
}
