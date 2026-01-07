import prisma from "../lib/prisma";

export class MunicipalityService {
  async create(data: { name: string; governmentId: number }) {
    return await prisma.municipality.create({
      data: {
        name: data.name,
        governmentId: data.governmentId,
      },
    });
  }

  async list(governmentId: number) {
    return await prisma.municipality.findMany({
      where: {
        governmentId,
      },
      orderBy: {
        name: "asc",
      },
    });
  }
}
