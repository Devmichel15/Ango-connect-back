import { Router } from "express";
import { GovernmentController } from "../controllers/governmentController";

const router = Router();
const governmentController = new GovernmentController();

// Cadastro do governo
router.post("/register", (req, res) =>
  governmentController.register(req, res)
);

// Login do governo
router.post("/login", (req, res) =>
  governmentController.login(req, res)
);

export default router;
