import { Injectable } from "@nestjs/common";

export interface IUser {
    id: number;
    username: string;
    email: string;
    password: string;
}

@Injectable()
export class AuthenticationService {
    private users: IUser[] = [];
    constructor() { }
    signup(data: any): number {
        const id =Date.now()
  this.users.push({ ...data , id});
        return id;
    }
}