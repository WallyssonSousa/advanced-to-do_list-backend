export interface ChangePasswordInput {
  email: string;
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordUseCase {
  execute(input: ChangePasswordInput): Promise<void>;
}