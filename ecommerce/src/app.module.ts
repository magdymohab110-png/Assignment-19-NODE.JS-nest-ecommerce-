import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({envFilePath : ".env.development" , isGlobal : true}),
MongooseModule.forRoot(process.env.DB_URI!, {
  serverSelectionTimeoutMS : 3000,
  onConnectionCreate: (connection: Connection) => {
    ConfigModule.forRoot({envFilePath : ".env.development" , isGlobal : true}),
    connection.on('connected', () => console.log("db connected successfully"));
    connection.on('error', (err : any) => console.log("fail to connect on db"));

    return connection;
     },
}), 
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
