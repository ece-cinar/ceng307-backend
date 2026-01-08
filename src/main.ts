import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // CORS Aktif etme
  app.enableCors(); 
  
  await app.listen(3000);
}
bootstrap();