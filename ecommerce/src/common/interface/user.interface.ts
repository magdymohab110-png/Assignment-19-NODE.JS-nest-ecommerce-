import { Types } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../enum/user.enum.js";

export interface IUser {
    fName : string,
    lName : string,
    email : string,
    password? : string,
    phone? : string,
    role? :RoleEnum ,
    gender? : GenderEnum,
    age? : number, 
    provider : ProviderEnum,
    isConfirmed : boolean,
    profileImage : string,
    isDeleted? : boolean,
    friends? : Types.ObjectId[],
    changeCredentialAt?: Date,


}