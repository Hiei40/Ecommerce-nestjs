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
    signup(data: any): IUser[] {
        const id =Date.now()
        const user: IUser = { ...data, id };
        this.users.push(user);
        return [user];
    }

    findAll(): IUser[] {
        return this.users;
    }
}