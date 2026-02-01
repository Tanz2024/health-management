import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./jwt.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Post("register")
  register(
    @Body()
    body: {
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
    }
  ) {
    return this.authService.register(body);
  }

  @Post("logout")
  logout() {
    return { ok: true };
  }

  @UseGuards(JwtAuthGuard)
  @Get("profile")
  profile(@Req() request: { user: { sub: string; email: string; role: string } }) {
    return { ok: true, user: request.user };
  }
}
