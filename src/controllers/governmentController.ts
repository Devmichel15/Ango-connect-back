import type { Request, Response } from "express";
import { GovernmentService } from "../services/governmentService";
import { ResponseHelper } from "../lib/responseHelper";
import { createGovernmentSchema, loginGovernmentSchema } from "../lib/validationSchemas";

const governmentService = new GovernmentService();

export class GovernmentController {

  async register(req: Request, res: Response) {
    try {
      const validation = createGovernmentSchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { name, email, province, password } = validation.data;

      const government = await governmentService.register({
        name,
        email,
        password,
        province,
      });

      return ResponseHelper.success(res, 'Governo cadastrado com sucesso', government, 201);
    } catch (error: any) {
      if (error.message === "Government already exists") {
        return ResponseHelper.error(res, 'Governo já cadastrado', 'GOVERNMENT_EXISTS', 400);
      }

      console.error('Erro ao cadastrar governo:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const validation = loginGovernmentSchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { email, password } = validation.data;

      const token = await governmentService.login({
        email,
        password,
      });

      return ResponseHelper.success(res, 'Login realizado com sucesso', { token });
    } catch (error: any) {
      if (
        error.message === "Government not found" ||
        error.message === "Invalid password"
      ) {
        return ResponseHelper.error(res, 'Email ou senha inválidos', 'INVALID_CREDENTIALS', 401);
      }

      console.error("Erro interno no login:", error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }
}
