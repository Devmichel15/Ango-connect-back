import prisma from "../lib/prisma";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class MunicipalityService {
  async create(data: { name: string; username: string; password: string; governmentId: number }) {
    const { name, username, password, governmentId } = data;

    const exist = await prisma.municipality.findUnique({
      where: { username },
    });

    if (exist) {
      throw new Error("Municipality username already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const municipality = await prisma.municipality.create({
      data: {
        name,
        username,
        password: passwordHash,
        governmentId,
      },
    });

    return {
      id: municipality.id,
      name: municipality.name,
      username: municipality.username,
      createdAt: municipality.createdAt,
    };
  }

  async login(data: { username: string; password: string }) {
    const { username, password } = data;

    const municipality = await prisma.municipality.findUnique({
      where: { username },
    });

    if (!municipality) {
      throw new Error("Municipality not found");
    }

    const passwordMatch = await bcrypt.compare(password, municipality.password);
    if (!passwordMatch) {
      throw new Error("Invalid password");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not configured");
    }

    const token = jwt.sign(
      {
        id: municipality.id,
        username: municipality.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return {
      token,
      user: {
        id: municipality.id,
        name: municipality.name,
        username: municipality.username,
      },
    };
  }

  async list(governmentId: number) {
    return await prisma.municipality.findMany({
      where: {
        governmentId,
      },
      select: {
        id: true,
        name: true,
        username: true,
        createdAt: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  }
}
