import { Router } from "express";
import { MunicipalityController } from "../controllers/municipalityController";

const router = Router();
const municipalityController = new MunicipalityController();

// Login do município (não precisa de auth)
router.post("/login", (req, res) => municipalityController.login(req, res));

export default router;
