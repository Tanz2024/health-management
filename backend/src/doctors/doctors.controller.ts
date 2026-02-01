import { Controller, Get, Param, Query } from "@nestjs/common";
import { DoctorsService } from "./doctors.service";

@Controller("doctors")
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Get()
  list(
    @Query("specialty") specialty?: string,
    @Query("area") area?: string,
    @Query("city") city?: string,
    @Query("telemedicine") telemedicine?: string,
    @Query("verified") verified?: string,
    @Query("minFee") minFee?: string,
    @Query("maxFee") maxFee?: string,
    @Query("sort") sort?: string,
    @Query("skip") skip?: string,
    @Query("take") take?: string
  ) {
    return this.doctorsService.list({
      specialty,
      area,
      city,
      telemedicine,
      verified,
      minFee,
      maxFee,
      sort,
      skip,
      take
    });
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.doctorsService.get(id);
  }
}
