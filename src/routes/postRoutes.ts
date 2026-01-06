import { Router } from "express";
import { createPost, getAllPosts } from "../controllers/postController";

const router = Router();

// Listar posts
router.get("/", getAllPosts);

// Criar post
router.post("/nova-postagem", createPost);

export default router;
