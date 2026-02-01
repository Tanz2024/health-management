import { Body, Controller, Delete, Get, Param, Patch, Put, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { ClinicsService } from "./clinics.service";

@Controller("admin/clinics")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("ADMIN")
export class ClinicsAdminController {
  constructor(private readonly clinicsService: ClinicsService) {}

  @Get()
  list(
    @Query("q") q?: string,
    @Query("area") area?: string,
    @Query("city") city?: string,
    @Query("verified") verified?: string,
    @Query("sort") sort?: string,
    @Query("skip") skip?: string,
    @Query("take") take?: string
  ) {
    return this.clinicsService.list({ q, area, city, verified, sort, skip, take });
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.clinicsService.get(id);
  }

  @Patch(":id/verify")
  verify(@Param("id") id: string, @Body() body: { verified: boolean }) {
    return this.clinicsService.update(id, { verified: body.verified });
  }

  @Put(":id")
  update(
    @Param("id") id: string,
    @Body() body: { name?: string; address?: string; area?: string; city?: string; phone?: string; verified?: boolean }
  ) {
    return this.clinicsService.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.clinicsService.remove(id);
  }
}
