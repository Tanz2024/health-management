import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DoctorsService {
  constructor(private readonly prisma: PrismaService) {}

  list(filters: {
    specialty?: string;
    area?: string;
    city?: string;
    telemedicine?: string;
    verified?: string;
    minFee?: string;
    maxFee?: string;
    sort?: string;
    skip?: string;
    take?: string;
  }) {
    const skip = filters.skip ? Number(filters.skip) : 0;
    const take = filters.take ? Number(filters.take) : 20;
    const minFee = filters.minFee ? Number(filters.minFee) : undefined;
    const maxFee = filters.maxFee ? Number(filters.maxFee) : undefined;
    const telemedicine = filters.telemedicine === "true";
    const verified = filters.verified === "true";

    const orderBy =
      filters.sort === "fee_asc"
        ? { fee: "asc" as const }
        : filters.sort === "fee_desc"
          ? { fee: "desc" as const }
          : { createdAt: "desc" as const };

    return this.prisma.doctorProfile.findMany({
      skip,
      take,
      orderBy,
      where: {
        specialty: filters.specialty ? { contains: filters.specialty, mode: "insensitive" } : undefined,
        telemedicine: filters.telemedicine ? telemedicine : undefined,
        verified: filters.verified ? verified : undefined,
        fee: {
          gte: minFee,
          lte: maxFee
        },
        chambers: filters.area || filters.city
          ? {
              some: {
                clinic: {
                  area: filters.area ? { contains: filters.area, mode: "insensitive" } : undefined,
                  city: filters.city ? { contains: filters.city, mode: "insensitive" } : undefined
                }
              }
            }
          : undefined
      },
      include: {
        user: true,
        chambers: {
          select: {
            id: true,
            visitingDays: true,
            visitingHours: true,
            clinic: { select: { name: true, area: true, address: true, city: true } }
          }
        },
        reviews: { select: { rating: true, comment: true, createdAt: true } }
      }
    });
  }

  get(id: string) {
    return this.prisma.doctorProfile.findUnique({
      where: { id },
      include: {
        user: true,
        chambers: { include: { clinic: true } },
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            communicationRating: true,
            explanationRating: true,
            waitingTimeRating: true,
            professionalismRating: true,
            facilityRating: true,
            patient: { select: { name: true } },
            appointment: { select: { type: true } }
          }
        }
      }
    });
  }
}
