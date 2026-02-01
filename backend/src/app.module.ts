import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { DoctorsModule } from "./doctors/doctors.module";
import { ClinicsModule } from "./clinics/clinics.module";
import { AppointmentsModule } from "./appointments/appointments.module";
import { AuthModule } from "./auth/auth.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [PrismaModule, DoctorsModule, ClinicsModule, AppointmentsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
