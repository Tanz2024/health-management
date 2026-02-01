import { Module } from "@nestjs/common";
import { ClinicsController } from "./clinics.controller";
import { ClinicsAdminController } from "./clinics.admin.controller";
import { ClinicsService } from "./clinics.service";
import { RolesGuard } from "../auth/roles.guard";

@Module({
  controllers: [ClinicsController, ClinicsAdminController],
  providers: [ClinicsService, RolesGuard]
})
export class ClinicsModule {}
