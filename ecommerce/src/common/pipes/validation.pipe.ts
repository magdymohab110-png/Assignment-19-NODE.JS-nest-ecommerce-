import { ArgumentMetadata, HttpException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class ValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(value.password !== value.cPassword) throw new HttpException("password not match cPassword" , 400);
    return value;  
}

}