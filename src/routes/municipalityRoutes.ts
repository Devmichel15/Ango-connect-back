import { Router } from "express";
import { MunicipalityController } from "../controllers/municipalityController";
import { authGovernment } from "../middlewares/authGovernment";

const router = Router();
const municipalityController = new MunicipalityController();

// Aplicar middleware de autenticação em todas as rotas de municípios
router.use(authGovernment);

// Criar município
router.post("/", (req, res) => municipalityController.create(req, res));

// Listar municípios do governo autenticado
router.get("/", (req, res) => municipalityController.list(req, res));

export default router;
