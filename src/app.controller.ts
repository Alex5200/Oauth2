import { GoogleOAuthGuard } from './oauth-google/google-oauth.guard';
import { Controller, Get, Request, UseGuards, Redirect } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { YandexOauthGuard } from './oauth-yandex/yandex-oauth.guard';

@ApiTags('auth')
@Controller('')
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get('')
  @UseGuards(YandexOauthGuard)
  @ApiOperation({ summary: 'Initiate Google OAuth2 flow' })
  async yandexAuth(@Request() req) {}

  @Get('auth/google/login')
  @UseGuards(GoogleOAuthGuard)
  @ApiOperation({ summary: 'Initiate Google OAuth2 flow' })
  async googleAuth(@Request() req) {}

  @Get('auth/google/callback')
  @UseGuards(GoogleOAuthGuard)
  @ApiOperation({ summary: 'Google OAuth2 redirect callback' })
  @Redirect('http://localhost:3000', 302)
  async googleAuthRedirect(@Request() req) {
    const { user } = req;
    const redirectUrl = new URL('http://localhost:5173/');

    // Add user data as URL parameters
    redirectUrl.searchParams.append('token', user.accessToken);
    redirectUrl.searchParams.append('email', user.email);
    redirectUrl.searchParams.append('photo', user.picture);
    redirectUrl.searchParams.append(
      'name',
      `${user.firstName} ${user.lastName}`,
    );

    return { url: redirectUrl.toString() };
  }
}
