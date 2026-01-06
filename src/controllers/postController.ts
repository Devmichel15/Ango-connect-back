import type { Request, Response } from 'express';
import { postService } from "../services/postService";

// Criar post do governo
export async function createPost(req: Request, res: Response): Promise<void> {
  try {
    const { title, content, governmentId } = req.body;

    if (!title || !content || !governmentId) {
      res.status(400).json({ error: "title, content and governmentId are required" });
      return;
    }

    const newPost = await postService.createPost({ title, content, governmentId });
    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

// Listar posts
export async function getAllPosts(req: Request, res: Response): Promise<void> {
  try {
    const posts = await postService.getAllPosts();
    res.status(200).json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
