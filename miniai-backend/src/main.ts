import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors({
    origin: 'http://localhost:5173',
  });

  await app.listen(3000);

  console.log('MiniAI backend running on http://localhost:3000');
}

bootstrap();
