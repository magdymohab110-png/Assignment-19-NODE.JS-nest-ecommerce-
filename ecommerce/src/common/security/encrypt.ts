import crypto from "crypto";




export class EncryptionService{

    private ENCRYPTION_KEY = Buffer.from(process.env.ENCRYPTION_KEY!);
    private IV_LENGTH = +process.env.IV_LENGTH!

    constructor(){}

 Encrypt(text : string){
const iv = crypto.randomBytes(this.IV_LENGTH);
const cipher = crypto.createCipheriv("aes-256-cbc" , this.ENCRYPTION_KEY , iv);
let encrypted = cipher.update(text , "utf-8" , "hex");
encrypted += cipher.final("hex");
return iv.toString("hex")+ ":" + encrypted;
}

 Decrypt(text : string){
    const [ivHex , encryptedText] = text.split(":");
    const iv = Buffer.from(ivHex as string , "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc" , this.ENCRYPTION_KEY , iv);
    let decrypted = decipher.update(encryptedText as string , "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted

}

}
