import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RouteConflictDetector } from '@nestjs/core/router/route-conflict-detector.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule , {
    routeConflictPolicy : {duplicate : "warn" , shadow : "warn"}
  });
  await app.listen(process.env.PORT ?? 3000 , ()=>{
    console.log(`the server is running in port ${process.env.PORT ?? 3000}`);
    
  });
}
void bootstrap();
