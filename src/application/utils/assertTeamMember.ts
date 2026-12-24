import { TeamRepositoryPort } from "../../domain/ports/output/TeamRepositoryPort";
import { ForbiddenError } from "../../domain/errors/ForbiddenError";

export async function assertTeamMember(
  teamRepository: TeamRepositoryPort,
  userUUID: string,
  teamUUID: string
): Promise<void> {
  const isMember = await teamRepository.isUserInTeam(userUUID, teamUUID);

  if (!isMember) throw new ForbiddenError();
}
