import prisma from "../lib/prisma";
import * as bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";

export class GovernmentService {

  async register(data: { name: string; email: string; password: string }) {
    const { name, email, password } = data;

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
    const { email, password } = data;

    const government = await prisma.government.findUnique({
      where: { email },
    });

    if (!government) {
      throw new Error("Government not found");
    }

    const passwordMatch = await bcrypt.compare(password, government.password);

    if (!passwordMatch) {
      throw new Error("Invalid password");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not configured");
    }

    const token = jwt.sign(
      { governmentId: government.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return {
      id: government.id,
      name: government.name,
      email: government.email,
      createdAt: government.createdAt,
      token,
    };
  }
}
