import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
    
profile(userId: string) {
    return {
        id: userId,
        username: "John Doe",
        email: "john.doe@example.com",
        password: 30,
    };
}
}