import type { Request, Response } from "express";
import { MunicipalityService } from "../services/municipalityService";
import { ResponseHelper } from "../lib/responseHelper";
import { createMunicipalitySchema } from "../lib/validationSchemas";

const municipalityService = new MunicipalityService();

export class MunicipalityController {
  async create(req: Request, res: Response) {
    try {
      const validation = createMunicipalitySchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { name } = validation.data;
      const governmentId = req.governmentId;

      if (!governmentId) {
        return ResponseHelper.error(res, 'Não autorizado', 'UNAUTHORIZED', 401);
      }

      const municipality = await municipalityService.create({
        name,
        governmentId,
      });

      return ResponseHelper.success(res, 'Município criado com sucesso', municipality, 201);
    } catch (error: any) {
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
