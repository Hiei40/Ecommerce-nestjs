import { Controller, Post, Body } from "@nestjs/common";
import { AuthenticationService, IUser } from "./auth.service";
import { SignupDTO } from "./dto/auth.dto";

@Controller("auth")
export class AuthenticationController {
    constructor(
        private readonly authenticationService: AuthenticationService
    ) { }

    @Post("signup")
    signup(@Body() body: SignupDTO): { message: string; result: IUser } {
        const user = this.authenticationService.signup(body);
        return { message: 'success', result: user };
    }
}
