import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.service.js";
import { UserModel } from "../../DB/model/user.model.js";
import { UserRepository } from "../../DB/repositories/user.repository.js";

@Module({
    imports : [UserModel],
    controllers :[AuthController],
    providers : [AuthService , UserRepository]
})

export class AuthModule { }