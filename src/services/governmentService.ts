import prisma from "../lib/prisma";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class GovernmentService {

  async register(data: { name: string; email: string; password: string, province: string }) {
    const { name, email, password, province } = data;

    const exist = await prisma.government.findUnique({
      where: { email },
    });

    if (exist) {
      throw new Error("Government already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const government = await prisma.government.create({
      data: {
        name,
        email,
        password: passwordHash,
        province
      },
    });

    return {
      id: government.id,
      name: government.name,
      email: government.email,
      createdAt: government.createdAt,
    };
  }
async login(data: { email: string; password: string }) {
  try {
    const { email, password } = data;

    // busca usuário no banco
    const government = await prisma.government.findUnique({
      where: { email },
    });

    if (!government) {
      throw new Error("Government not found");
    }

    // verifica senha
    const passwordMatch = await bcrypt.compare(password, government.password);
    if (!passwordMatch) {
      throw new Error("Invalid password");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not configured");
    }

    // cria token
    const token = jwt.sign(
      {
        id: government.id,
        email: government.email,
         // se você tiver campo role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // retorna token + dados do usuário (sem a senha!)
    return {
      token,
      user: {
        id: government.id,
        name: government.name,
        email: government.email,
        
      },
    };
  } catch (error) {
    throw error;
  }
}

}
