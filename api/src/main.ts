import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import {
  Logger,
  StandardSchemaValidationPipe,
  VersioningType,
} from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new StandardSchemaValidationPipe());

  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? [
      'http://localhost:3000',
      // Add your production frontend app here
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS', 'QUERY'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  }); 

  app.use(helmet());
  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  const logger = new Logger('Bootstrap');
  logger.log(`Listening on port ${port}`);
  logger.log(`CORS origins: ${process.env.CORS_ORIGIN ?? 'http://localhost:3000'}`);
  logger.log(`Authorized parties: ${process.env.CLERK_AUTHORIZED_PARTIES}`);
}
await bootstrap();
