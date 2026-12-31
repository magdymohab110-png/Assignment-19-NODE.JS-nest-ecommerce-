import{hashSync , compareSync} from "bcrypt"


export const HashSync = ({plainText , SALT_ROUNDS = +process.env.SALT_ROUNDS!} : {plainText : string , SALT_ROUNDS? : number } )=>{
    return hashSync(plainText , SALT_ROUNDS );
};

export const CompareSync = async({plainText , Encrypted} : {plainText : string , Encrypted : string} )=>{
    return compareSync(plainText , Encrypted);
}