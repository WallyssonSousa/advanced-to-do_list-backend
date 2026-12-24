export interface DeleteTaskUseCase {
  execute(uuid: string, userUUID: string): Promise<void>;
}
