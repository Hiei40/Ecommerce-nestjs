import { Injectable } from "@nestjs/common";
import { IUser } from "../auth/auth.service";

@Injectable()
export class UserService {

profile(userId: string): IUser {
    return {
        id: Number(userId),
        username: "John Doe",
        email: "john.doe@example.com",
        password: "30",
    };
}
}