import { Model } from "mongoose";
import { User } from "../model/user.model.js";
import { DBRepository } from "./db.repository.js";

import { InjectModel } from "@nestjs/mongoose";
import { IUser } from "../../common/interface/user.interface.js";

 export class UserRepository extends DBRepository<IUser>{

    constructor(@InjectModel(User.name) _model : Model<IUser>){
        super(_model);
    }

}


