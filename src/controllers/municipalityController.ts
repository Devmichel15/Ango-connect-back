import type { Request, Response } from "express";
import { MunicipalityService } from "../services/municipalityService";

const municipalityService = new MunicipalityService();

export class MunicipalityController {
  async create(req: Request, res: Response) {
    try {
      const { name } = req.body;
      const governmentId = req.governmentId;

      if (!governmentId) {
        return res.status(401).json({ error: "Não autorizado" });
      }

      if (!name) {
        return res
          .status(400)
          .json({ error: "Nome do município é obrigatório" });
      }

      const municipality = await municipalityService.create({
        name,
        governmentId,
      });

      return res.status(201).json(municipality);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao criar município" });
    }
  }

  async list(req: Request, res: Response) {
    try {
      const governmentId = req.governmentId;

      if (!governmentId) {
        return res.status(401).json({ error: "Não autorizado" });
      }

      const municipalities = await municipalityService.list(governmentId);

      return res.status(200).json(municipalities);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao listar municípios" });
    }
  }
}
