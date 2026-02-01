import { Controller, Get, Param, Query } from "@nestjs/common";
import { ClinicsService } from "./clinics.service";

@Controller("clinics")
export class ClinicsController {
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
}
