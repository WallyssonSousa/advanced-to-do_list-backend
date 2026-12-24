import { Request, Response } from "express";
import { ChangePasswordUseCase } from "../../../domain/ports/input/ChangePasswordUseCase";

export class ChangePasswordController {

  constructor(
    private readonly useCase: ChangePasswordUseCase
  ) {}

  async handle(req: Request, res: Response): Promise<Response> {
    const { email, currentPassword, newPassword } = req.body ?? {};

    if (![email, currentPassword, newPassword].every((v) => typeof v === "string" && v)) {
      return res.status(400).json({
        message: "Informe e-mail, senha atual e nova senha"
      });
    }

    try {
      await this.useCase.execute({ email, currentPassword, newPassword });

      return res.json({
        message: "Senha atualizada com sucesso"
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      return res.status(400).json({ message });
    }
  }
}