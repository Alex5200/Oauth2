import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-oauth2';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class YandexStrategy extends PassportStrategy(Strategy, 'yandex') {
  constructor(private configService: ConfigService) {
    super({
      authorizationURL: 'https://oauth.yandex.ru/authorize',
      tokenURL: 'https://oauth.yandex.ru/token',
      clientID: configService.getOrThrow<string>('YANDEX_CLIENT_ID'),
      clientSecret: configService.getOrThrow<string>('YANDEX_CLIENT_SECRET'),
      callbackURL: `${configService.getOrThrow<string>('YANDEX_REDIRECT_URI')}/auth/yandex/callback`,
      scope: ['login:email', 'userinfo.email', 'userinfo.profile'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ) {
    try {
      const { id, displayName, emails, photos } = profile;

      if (!emails || !emails[0]?.value) {
        throw new Error('No email provided by Yandex');
      }

      const user = {
        id,
        email: emails[0].value,
        name: displayName || '',
        picture: photos?.[0]?.value,
        accessToken,
        refreshToken,
      };

      done(null, user);
    } catch (error) {
      done(error, false);
    }
  }
}
