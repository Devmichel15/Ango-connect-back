import type { Request, Response } from "express";
import { GovernmentService } from "../services/governmentService";

const governmentService = new GovernmentService();

export class GovernmentController {

  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;

      const government = await governmentService.register({
        name,
        email,
        password,
      });

      return res.status(201).json(government);
    } catch (error: any) {
      if (error.message === "Government already exists") {
        return res.status(400).json({
          error: "Governo já cadastrado",
        });
      }

      return res.status(500).json({
        error: "Erro ao cadastrar governo",
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const result = await governmentService.login({
        email,
        password,
      });

      return res.status(200).json(result);
    } catch (error: any) {
      if (
        error.message === "Government not found" ||
        error.message === "Invalid password"
      ) {
        return res.status(401).json({
          error: "Email ou senha inválidos",
        });
      }

      return res.status(500).json({
        error: "Erro ao efetuar login",
      });
    }
  }
}
