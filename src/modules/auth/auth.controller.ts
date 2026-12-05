import { Controller, Post, Body, ValidationPipe } from "@nestjs/common";
import { AuthenticationService, IUser } from "./auth.service";
import { SignupDTO,  } from "./dto/auth.dto";
import { CustomValidationPipe } from "../../common/pipes/signup.custom.pipe";

@Controller("auth")
export class AuthenticationController {
    constructor(
        private readonly authenticationService: AuthenticationService
    ) { }

    @Post("signup")
    signup(@Body(new ValidationPipe(
       { 
          skipMissingProperties:true,
        //stopAtFirstError: true ,
        //  whitelist:true,
        //  forbidUnknownValues:true,
        // dismissDefaultMessages:true,
        // disableErrorMessages:true,
        }
        )) body: SignupDTO):
    { message: string; result: IUser[] } {
        const users:IUser[] = this.authenticationService.signup(body);
        return { message: 'success', result: users};
    }
}
