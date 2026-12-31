import { Types } from 'mongoose';
import { IUser } from './../../../common/interface/user.interface';
import { GenderEnum, ProviderEnum, RoleEnum } from '../../../common/enum/user.enum.js';
export class signUpDto implements IUser {

    age?: number | undefined;
    changeCredentialAt?: Date | undefined;
    email: string;
    fName: string;
    friends?: Types.ObjectId[] | undefined;
    gender?: GenderEnum | undefined;
    isConfirmed: boolean;
    isDeleted?: boolean | undefined;
    lName: string;
    password?: string | undefined;
    phone?: string | undefined;
    profileImage: string;
    provider: ProviderEnum;
    role?: RoleEnum | undefined;
}