import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

import { AppModule } from './app.module';
import { ExceptionsFilter } from './common/filters/exceptions.filter';
import { ResultInterceptor } from './common/interceptor/result.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  app.setGlobalPrefix('/api');

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  const httpAdapter = app.get(HttpAdapterHost);
  app.useGlobalFilters(new ExceptionsFilter(httpAdapter));
  app.useGlobalInterceptors(new ResultInterceptor());

  const port = configService.get<number>('PORT', 3000);

  await app.listen(port);
}

const logger = new Logger('Bootstrap');
process.on('unhandledRejection', (err) => {
  logger.warn(err as Error);
});

process.on('uncaughtException', (err) => {
  logger.error(err);
  process.exit(1);
});

void bootstrap();
