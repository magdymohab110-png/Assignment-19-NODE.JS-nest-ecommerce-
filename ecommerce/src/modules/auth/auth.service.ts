import { ConflictException, Injectable } from "@nestjs/common";
import { UserRepository } from "../../DB/repositories/user.repository.js";
import { IUser } from "../../common/interface/user.interface.js";

@Injectable()
export class AuthService{
    constructor(private readonly _userRepo : UserRepository){}
    
    async signUp(body : any){
        const emailExist = await this._userRepo.findOne({filter : {email : body.email}});
        if(emailExist) throw new ConflictException("conflict email");
        const user = await this._userRepo.create(body as Partial<IUser>);
        return user
    }
}