# OAuth2 Authentication Service

> **Roadmap** 🚀
> 
> ### Planned Features:
> - [ ] GitHub OAuth2 Integration
> - [ ] VK OAuth2 Integration
> - [ ] Telegram Login Widget Integration
> - [ ] Prisma ORM for Database Operations
> - [ ] User Management System
> - [ ] Role-based Access Control (RBAC)
> - [ ] Refresh Token Rotation
> - [ ] Rate Limiting
> - [ ] Email Verification
> - [ ] Two-Factor Authentication (2FA)
> - [ ] API Documentation with Swagger/OpenAPI

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

OAuth2 Authentication Service with Google and Yandex providers built with NestJS. This project demonstrates how to implement OAuth2 authentication using Passport.js strategies for both Google and Yandex.

## Features

- Google OAuth2 authentication
- Yandex OAuth2 authentication
- JWT token generation
- Swagger API documentation
- Environment-based configuration

## Project Structure

```
src/
├── oauth-google/
│   ├── google-oauth.guard.ts  # Google OAuth guard
│   └── google.strategy.ts     # Google OAuth strategy
├── oauth-yandex/
│   ├── yandex-oauth.guard.ts  # Yandex OAuth guard
│   └── yandex.strategy.ts     # Yandex OAuth strategy
├── app.controller.ts          # Main controller with auth endpoints
├── app.module.ts              # Root application module
└── main.ts                    # Application entry point
```

## Authentication Flow

1. User initiates OAuth flow by visiting `/auth/google` or `/auth/yandex`
2. User authenticates with the provider (Google/Yandex)
3. Provider redirects back to our callback URL with an authorization code
4. Server exchanges code for access/refresh tokens
5. User receives JWT token for subsequent authenticated requests

## Code Examples

### Google OAuth Strategy

```typescript
// google.strategy.ts
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }
  
  async validate(accessToken: string, refreshToken: string, profile: any) {
    // Process and return user data
    return {
      email: profile.emails[0].value,
      firstName: profile.name.givenName,
      lastName: profile.name.familyName,
      accessToken,
    };
  }
}
```

### Yandex OAuth Strategy

```typescript
// yandex.strategy.ts
@Injectable()
export class YandexStrategy extends PassportStrategy(Strategy, 'yandex') {
  constructor() {
    super({
      authorizationURL: 'https://oauth.yandex.ru/authorize',
      tokenURL: 'https://oauth.yandex.ru/token',
      clientID: process.env.YANDEX_CLIENT_ID,
      clientSecret: process.env.YANDEX_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/auth/yandex/callback',
      scope: ['login:email', 'userinfo.email', 'userinfo.profile'],
    });
  }
  
  async validate(accessToken: string, refreshToken: string, profile: any) {
    // Process and return user data
    return {
      email: profile.emails[0].value,
      name: profile.displayName,
      accessToken,
    };
  }
}
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Yandex OAuth
YANDEX_CLIENT_ID=your_yandex_client_id
YANDEX_CLIENT_SECRET=your_yandex_client_secret
YANDEX_REDIRECT_URI=http://localhost:3000

# App
PORT=3000
JWT_SECRET=your_jwt_secret
```

## API Endpoints

- `GET /auth/google` - Initiate Google OAuth flow
- `GET /auth/google/callback` - Google OAuth callback
- `GET /auth/yandex` - Initiate Yandex OAuth flow
- `GET /auth/yandex/callback` - Yandex OAuth callback
- `GET /profile` - Get current user profile (protected route)

## Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env`
4. Run the application:
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run build
   npm run start:prod
   ```
5. Access Swagger documentation at `http://localhost:3000/api`

## Testing

Run the test suite:

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## License

This project is [MIT licensed](LICENSE).
