import type { Request, Response } from "express";
import { MunicipalityService } from "../services/municipalityService";
import { ResponseHelper } from "../lib/responseHelper";
import { createMunicipalitySchema, loginMunicipalitySchema } from "../lib/validationSchemas";

const municipalityService = new MunicipalityService();

export class MunicipalityController {
  async create(req: Request, res: Response) {
    try {
      const validation = createMunicipalitySchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { name, username, password } = validation.data;
      const governmentId = req.governmentId;

      if (!governmentId) {
        return ResponseHelper.error(res, 'Não autorizado', 'UNAUTHORIZED', 401);
      }

      const municipality = await municipalityService.create({
        name,
        username,
        password,
        governmentId,
      });

      return ResponseHelper.success(res, 'Município criado com sucesso', municipality, 201);
    } catch (error: any) {
      if (error.message === "Municipality username already exists") {
        return ResponseHelper.error(res, 'Username já existe', 'USERNAME_EXISTS', 400);
      }

      console.error('Erro ao criar município:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const validation = loginMunicipalitySchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { username, password } = validation.data;

      const token = await municipalityService.login({
        username,
        password,
      });

      return ResponseHelper.success(res, 'Login realizado com sucesso', { token });
    } catch (error: any) {
      if (
        error.message === "Municipality not found" ||
        error.message === "Invalid password"
      ) {
        return ResponseHelper.error(res, 'Username ou senha inválidos', 'INVALID_CREDENTIALS', 401);
      }

      console.error("Erro interno no login:", error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }
  async create(req: Request, res: Response) {
    try {
      const validation = createMunicipalitySchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { name, username, password } = validation.data;
      const governmentId = req.governmentId;

      if (!governmentId) {
        return ResponseHelper.error(res, 'Não autorizado', 'UNAUTHORIZED', 401);
      }

      const municipality = await municipalityService.create({
        name,
        username,
        password,
        governmentId,
      });

      return ResponseHelper.success(res, 'Município criado com sucesso', municipality, 201);
    } catch (error: any) {
      if (error.message === "Municipality username already exists") {
        return ResponseHelper.error(res, 'Username já existe', 'USERNAME_EXISTS', 400);
      }

      console.error('Erro ao criar município:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }

  async list(req: Request, res: Response) {
    try {
      const governmentId = req.governmentId;

      if (!governmentId) {
        return ResponseHelper.error(res, 'Não autorizado', 'UNAUTHORIZED', 401);
      }

      const municipalities = await municipalityService.list(governmentId);

      return ResponseHelper.success(res, 'Municípios listados com sucesso', municipalities);
    } catch (error: any) {
      console.error('Erro ao listar municípios:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }
}
