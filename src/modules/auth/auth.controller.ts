import { Controller, Post, Body, ValidationPipe, Query, UsePipes } from "@nestjs/common";
import { AuthenticationService, IUser } from "./auth.service";
import { SignupDTO, signupQueryDTO,  } from "./dto/auth.dto";
 
// @UsePipes(new ValidationPipe({
//         whitelist: true,
//         forbidNonWhitelisted: true,
//     }))
@Controller("auth")
export class AuthenticationController {
    constructor(
        private readonly authenticationService: AuthenticationService
    ) { }

    @Post("signup")
    signup(@Body() body: SignupDTO,
    
    @Query() query: signupQueryDTO,

    ):
    { message: string; result: IUser[] } {
        const users:IUser[] = this.authenticationService.signup(body);
        return { message: 'success', result: users};
    }
}
