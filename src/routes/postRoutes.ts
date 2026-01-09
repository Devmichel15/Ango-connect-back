import { Router } from "express";
import { createPost, getAllPosts } from "../controllers/postController";
import { authGovernment } from "../middlewares/authGovernment";

const router = Router();

// Aplicar middleware de autenticação em todas as rotas de posts
router.use(authGovernment);

// Listar posts
router.get("/", getAllPosts);

// Criar post
router.post("/nova-postagem", createPost);

export default router;
