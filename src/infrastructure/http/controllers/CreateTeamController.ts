import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { CreateTeamUseCase } from "@/domain/ports/input/CreateTeamUseCase";

export class CreateTeamController {  
    constructor(
        private readonly createTeamUseCase: CreateTeamUseCase
    ){}

    async handle(req: AuthRequest, res: Response): Promise<Response>{
        const { name, description } = req.body;
        
        const userUUID = req.user!.uuid;

        await this.createTeamUseCase.execute({
            name, 
            description,
            userUUID
        });

        return res.status(201).json({
            message: "Team criado com sucesso"
        })
    }
}