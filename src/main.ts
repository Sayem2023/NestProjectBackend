import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //we don't need to add validation pipes in each controller method
  app.useGlobalPipes(
    new ValidationPipe({
      //ignore other extra property (key:value) that are not matched with dtos
      whitelist: true,
      //throw an error for the extra property on request bdy and will not handle the request body
      forbidNonWhitelisted: true,
      // make the object in the request body into a instance of CreateUserDto
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
