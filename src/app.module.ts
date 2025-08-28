import { GoogleStrategy } from './oauth-google/google.strategy';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { YandexStrategy } from './oauth-yandex/yandex.strategy';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService, GoogleStrategy, YandexStrategy],
})
export class AppModule {}
