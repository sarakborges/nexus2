import { AppModule } from './app.module'
import { getAllowedFrontendOrigins } from './origin.util'
import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import 'reflect-metadata'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true
    })
  )
  app.enableCors({ origin: getAllowedFrontendOrigins(), credentials: true })
  await app.listen(
    Number(process.env.PORT ?? process.env.BFF_PORT ?? 3001),
    '0.0.0.0'
  )
}
void bootstrap()
