import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { AppointmentsService } from "./appointments.service";

@Controller("appointments")
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Get()
  list(
    @Query("patientId") patientId?: string,
    @Query("doctorId") doctorId?: string,
    @Query("status") status?: string,
    @Query("skip") skip?: string,
    @Query("take") take?: string
  ) {
    return this.appointmentsService.list({ patientId, doctorId, status, skip, take });
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.appointmentsService.get(id);
  }

  @Post()
  create(@Body() body: { patientId: string; doctorId: string; chamberId?: string; type: string; date: string }) {
    return this.appointmentsService.create(body);
  }
}
