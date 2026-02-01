import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ClinicsService {
  constructor(private readonly prisma: PrismaService) {}

  list(filters: {
    q?: string;
    area?: string;
    city?: string;
    verified?: string;
    sort?: string;
    skip?: string;
    take?: string;
  }) {
    const skip = filters.skip ? Number(filters.skip) : 0;
    const take = filters.take ? Number(filters.take) : 20;
    const verified = filters.verified === "true";
    const orderBy =
      filters.sort === "verified"
        ? [{ verified: "desc" as const }, { createdAt: "desc" as const }]
        : [{ createdAt: "desc" as const }];

    return this.prisma.clinic.findMany({
      skip,
      take,
      orderBy,
      where: {
        name: filters.q ? { contains: filters.q, mode: "insensitive" } : undefined,
        area: filters.area ? { contains: filters.area, mode: "insensitive" } : undefined,
        city: filters.city ? { contains: filters.city, mode: "insensitive" } : undefined,
        verified: filters.verified ? verified : undefined
      },
      include: { chambers: { include: { doctor: { include: { user: true } } } } }
    });
  }

  get(id: string) {
    return this.prisma.clinic.findUnique({
      where: { id },
      include: { chambers: { include: { doctor: { include: { user: true } } } } }
    });
  }

  update(
    id: string,
    data: { name?: string; address?: string; area?: string; city?: string; phone?: string; verified?: boolean }
  ) {
    return this.prisma.clinic.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.clinic.delete({ where: { id } });
  }
}
