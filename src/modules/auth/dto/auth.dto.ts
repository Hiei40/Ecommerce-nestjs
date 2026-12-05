import { BadRequestException } from "@nestjs/common";
import { IsEmail, IsNotEmpty, isString, IsString, IsStrongPassword, Length, MaxLength, MinLength, registerDecorator, Validate, ValidateIf, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { IsMatched, IsMatchedMethod } from "../../../common/decorators/isMatched.custom.decorator";


export class SignupDTO {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;
  @IsMatched<string>(["email"], { message: "confirm email not identical with email" })
  confirmEmail: string;
  @IsStrongPassword()
  password: string;
  @ValidateIf((data: SignupDTO) => {
    if (!data.password) {
      throw new BadRequestException('missing password with cpassword');
    };
    return Boolean(data.password);
  })
  @Validate(IsMatchedMethod, { message: 'Passwords do not identical with confirmation password' })
  @IsMatched<string>(["password"], { message: "password not identical with confirmation password" })
  confirmPassword: string;
}


export class signupQueryDTO {
  @IsString()
  @Length(2, 25)
  flag: string;
}