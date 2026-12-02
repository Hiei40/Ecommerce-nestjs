
import { Body, Controller, Post, Res } from "@nestjs/common";
import express from "express";
import { AuthenticationService } from "./auth.service";

@Controller("auth")
export class AuthenticationController {
constructor(
    private readonly authenticationService: AuthenticationService) 
    {

}

@Post("signup")
signup(@Body() body: any):{message: string, result: number} {
const userid:number = this.authenticationService.signup(body);
 return {message: "Done", result: userid};

}




}