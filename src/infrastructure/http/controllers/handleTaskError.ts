import { Response } from "express";
import { ForbiddenError } from "../../../domain/errors/ForbiddenError";

export function handleTaskError(error: unknown, res: Response): Response {
  const message = error instanceof Error ? error.message : "Unknown error";
  return res.status(error instanceof ForbiddenError ? 403 : 400).json({ message });
}
