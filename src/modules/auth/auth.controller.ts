import { Controller, Post, Body } from "@nestjs/common";
import { AuthenticationService, IUser } from "./auth.service";
import { SignupDTO } from "./dto/auth.dto";
import { CustomValidationPipe } from "../../common/pipes/signup.custom.pipe";

@Controller("auth")
export class AuthenticationController {
    constructor(
        private readonly authenticationService: AuthenticationService
    ) { }

    @Post("signup")
    signup(@Body(new CustomValidationPipe) body: SignupDTO): 
    { message: string; result: IUser[] } {
        const user: IUser = this.authenticationService.signup(body);
        return { message: 'success', result: [user]};
    }
}
