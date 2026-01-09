import type { Request, Response } from 'express';
import { PostService } from "../services/postService";
import { ResponseHelper } from "../lib/responseHelper";
import { createPostSchema } from "../lib/validationSchemas";

const postService = new PostService();

export class PostController {
  async createPost(req: Request, res: Response) {
    try {
      const validation = createPostSchema.safeParse(req.body);
      if (!validation.success) {
        return ResponseHelper.error(res, 'Dados inválidos', validation.error.issues.map((e: any) => e.message).join(', '), 400);
      }

      const { title, content } = validation.data;
      const governmentId = req.governmentId;

      if (!governmentId) {
        return ResponseHelper.error(res, 'Não autorizado', 'UNAUTHORIZED', 401);
      }

      const newPost = await postService.createPost({ title, content, governmentId });
      return ResponseHelper.success(res, 'Post criado com sucesso', newPost, 201);
    } catch (error: any) {
      console.error('Erro ao criar post:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }

  async getAllPosts(req: Request, res: Response) {
    try {
      const posts = await postService.getAllPosts();
      return ResponseHelper.success(res, 'Posts listados com sucesso', posts);
    } catch (error: any) {
      console.error('Erro ao listar posts:', error);
      return ResponseHelper.error(res, 'Erro interno do servidor', 'INTERNAL_ERROR', 500);
    }
  }
}

// Para compatibilidade com importações existentes
export const createPost = (req: Request, res: Response) => new PostController().createPost(req, res);
export const getAllPosts = (req: Request, res: Response) => new PostController().getAllPosts(req, res);
