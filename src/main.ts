import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  process.env.TZ = '-03:00';

  app.useGlobalPipes(new ValidationPipe());
  //ativa a classe validationpipe em todas as requisições http

  app.enableCors();
  //permite que o servidor atenda requisições de diferentes origens,
  //importante quando mudar do local host para a nuvem

  //configuração futura para o cors
  //{
  //origin: 'http://site.com', //o dominio
  //methods: 'GET, POST, PUT, DELETE', //os metodos permitidos
  //allowedHeaders: 'Content-Type, Authorization', //cabeçalhos permitidos
  //}

  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
