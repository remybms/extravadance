import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { ReponseConnexionDto } from "./auth.types.js";
import { AuthService } from "./auth.service.js";
import { Public } from "./public.decorator.js";

@Controller('auth')
export class AuthController {
    constructor(private readonly authSerivce: AuthService) {}

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(@Body() body: unknown): Promise<ReponseConnexionDto> {
        return this.authSerivce.login(body)
    }
}
