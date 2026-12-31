import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enum/user.enum.js";
import { IUser } from "../../common/interface/user.interface.js";
import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from "mongoose";
import { HashSync } from "../../common/security/hash.js";
import { EncryptionService } from "../../common/security/encrypt.js";



@Schema()
export class User implements IUser{
    
   @Prop({type : String , trim : true , required : true , minLength : 3 , maxLength : 20 })
    fName : string

    @Prop({type : String , trim : true , required : true , minLength : 3 , maxLength : 20 })
    lName : string

    
    @Prop({type : String , trim : true , lowercase : true , unique : true , required : true })
    email : string

    @Prop({type : Number  , min : 18 , max : 60})
    age?: number | undefined;

    @Prop({type :Date})
    changeCredentialAt?: Date | undefined;

    @Prop({type : [{type : Types.ObjectId , ref : "User"}]})
    friends?: Types.ObjectId[] | undefined; 

    @Prop({type : String , enum : [GenderEnum.male , GenderEnum.female] , default : GenderEnum.male})
    gender?: GenderEnum | undefined;

    @Prop({type : Boolean})
    isConfirmed: boolean;

    @Prop({type : Boolean})
    isDeleted?: boolean | undefined;

    @Prop( {type : String , trim : true , required : function(this : IUser){
        return this.provider !== ProviderEnum.google
    }})
    password?: string | undefined;

    @Prop({type : String})
    phone?: string | undefined;

    @Prop({type : String})
    profileImage: string;
    
    @Prop( { type : String,enum : Object.keys(ProviderEnum),default: ProviderEnum.system })
    provider: ProviderEnum;

    @Prop({type : String , enum : [RoleEnum.user , RoleEnum.admin] , default : RoleEnum.user})
    role?: RoleEnum | undefined;
}



export const userSchema = SchemaFactory.createForClass(User);

export type HUserDocument = HydratedDocument<IUser>

export const UserModel = MongooseModule.forFeatureAsync([
    {
        name : User.name,
        useFactory: () => {
          const schema = userSchema;
          const encryption = new EncryptionService()
          schema.pre('save', function () {
            
            if(this.modifiedPaths().includes("password") && this.password) {
                this.password = HashSync({plainText : this.password!})
            }

            if(this.modifiedPaths().includes("phone") && this.phone){
                this.phone = encryption.Encrypt(this.phone)
            }
          });

          schema.post("save" , function(doc){
            if(doc.phone) doc.phone = encryption.Decrypt(doc.phone)
          })
          return schema;
    }
}
])