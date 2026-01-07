import prisma from "../lib/prisma";
import type { GovernmentPost, Government } from "../../generated/prisma/client";

const postService = {
  // Criar novo post do governo
  async createPost(data: { title: string; content: string; governmentId: number }): Promise<GovernmentPost & { government: Government }> {
    const { title, content, governmentId } = data;

    return await prisma.governmentPost.create({
      data: {
        title,
        content,
        governmentId,
      },
      include: {
        government: true,
      },
    });
  },

  // Listar todos os posts
  async getAllPosts(): Promise<(GovernmentPost & { government: Government })[]> {
    return await prisma.governmentPost.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        government: true,
      },
    });
  },
};

export default postService;
