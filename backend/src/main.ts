import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3002'],
    methods: ['GET', 'POST'],
    credentials: true,
  });

  // Serve static files from uploads directory
  // Note: In production, use S3 or presigned URLs instead
  app.use('/uploads', express.static('uploads'));

  await app.listen(3001);
  console.log('Backend server running on http://localhost:3001');
}
bootstrap();
