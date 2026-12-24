export interface ReorderItem {
  uuid: string;
  status?: "todo" | "inprogress" | "done";
  position?: number;
}

export interface ReorderTasksUseCase {
  execute(teamUUID: string, userUUID: string, items: ReorderItem[]): Promise<void>;
}
