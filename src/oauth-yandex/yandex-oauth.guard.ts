import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

@Injectable()
export class YandexOauthGuard extends AuthGuard('yandex') {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const result = (await super.canActivate(context)) as boolean;
    const request = context.switchToHttp().getRequest<Request>();
    await super.logIn(request);
    return result;
  }

  handleRequest(err: Error | null, user: any) {
    if (err || !user) {
      if (err) {
        throw err;
      }
      throw new UnauthorizedException('Yandex authentication failed');
    }
    return user;
  }
}
