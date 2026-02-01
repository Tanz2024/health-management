import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  list(filters: { patientId?: string; doctorId?: string; status?: string; skip?: string; take?: string }) {
    const skip = filters.skip ? Number(filters.skip) : 0;
    const take = filters.take ? Number(filters.take) : 20;

    return this.prisma.appointment.findMany({
      skip,
      take,
      orderBy: { date: "desc" },
      where: {
        patientId: filters.patientId,
        doctorId: filters.doctorId,
        status: filters.status as any
      },
      include: { patient: true, doctor: { include: { user: true } }, chamber: true }
    });
  }

  get(id: string) {
    return this.prisma.appointment.findUnique({
      where: { id },
      include: { patient: true, doctor: { include: { user: true } }, chamber: true, review: true }
    });
  }

  create(body: { patientId: string; doctorId: string; chamberId?: string; type: string; date: string }) {
    return this.prisma.appointment.create({
      data: {
        patientId: body.patientId,
        doctorId: body.doctorId,
        chamberId: body.chamberId,
        type: body.type,
        date: new Date(body.date)
      }
    });
  }
}
