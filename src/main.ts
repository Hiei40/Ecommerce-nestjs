import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';

async function bootstrap() {
  const port:number| string = process.env.PORT??3000;
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  await app.listen(port);
  console.log(`server is running on port ${port}`);
}
void bootstrap();
