import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma/prisma.service";
import * as bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      return { ok: false, message: "User not found" };
    }
    if (!user.passwordHash) {
      return { ok: false, message: "Password not set. Please reset your account." };
    }
    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return { ok: false, message: "Invalid credentials" };
    }
    const token = this.jwtService.sign({ sub: user.id, email: user.email, role: user.role });
    return { ok: true, token, user };
  }

  async register(input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: "patient" | "doctor";
    bmdcNumber?: string;
    specialty?: string;
    qualifications?: string;
    bio?: string;
    fee?: number;
    telemedicine?: boolean;
  }) {
    const existing = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
      return { ok: false, message: "Email already registered." };
    }

    const role = input.role === "doctor" ? "DOCTOR" : "PATIENT";
    if (role === "DOCTOR") {
      const hasText = (value?: string) => Boolean(value && value.trim().length > 0);
      const fee = typeof input.fee === "number" && Number.isFinite(input.fee) ? input.fee : null;
      if (!hasText(input.bmdcNumber) || !hasText(input.specialty) || !hasText(input.qualifications) || fee === null) {
        return {
          ok: false,
          message: "Doctor registration requires BMDC number, specialty, qualifications, and fee."
        };
      }
    }
    const passwordHash = await bcrypt.hash(input.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        role,
        passwordHash
      }
    });

    if (role === "DOCTOR") {
      await this.prisma.doctorProfile.create({
        data: {
          userId: user.id,
          bmdcNumber: input.bmdcNumber?.trim() || null,
          specialty: input.specialty?.trim() || "General",
          qualifications: input.qualifications?.trim() || null,
          bio: input.bio?.trim() || null,
          fee: typeof input.fee === "number" && Number.isFinite(input.fee) ? input.fee : 0,
          verified: false,
          telemedicine: input.telemedicine ?? false
        }
      });
    }

    const token = this.jwtService.sign({ sub: user.id, email: user.email, role: user.role });
    return { ok: true, token, user };
  }
}
