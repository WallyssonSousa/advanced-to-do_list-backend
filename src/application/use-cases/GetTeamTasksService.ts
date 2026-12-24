import { GetTeamTasksUseCase } from "../../domain/ports/input/GetTeamTasksUseCase";
import { TaskRepositoryPort } from "../../domain/ports/output/TaskRepositoryPort";
import { TeamRepositoryPort } from "../../domain/ports/output/TeamRepositoryPort";
import { assertTeamMember } from "../utils/assertTeamMember";
import { Task } from "../../domain/entities/Task";

export class GetTeamTasksService implements GetTeamTasksUseCase {
  constructor(
    private readonly taskRepository: TaskRepositoryPort,
    private readonly teamRepository: TeamRepositoryPort
  ) {}

  async execute(teamUUID: string, userUUID: string): Promise<Task[]> {
    await assertTeamMember(this.teamRepository, userUUID, teamUUID);

    return this.taskRepository.findByTeam(teamUUID);
  }
}
