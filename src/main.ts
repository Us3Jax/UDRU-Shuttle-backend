import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ เปิด CORS
  app.enableCors({
    origin: '*', // frontend
    credentials: true,
  });

  await app.listen(3000, '0.0.0.0');
  console.log('✅ SERVER RUNNING ON PORT 3000');
}
bootstrap();
