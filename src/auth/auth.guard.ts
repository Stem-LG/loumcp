import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly config: ConfigService) { }

  private getValidApiKeys(): string[] {
    return (this.config.get<string>('VALID_API_KEYS') || '')
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
  }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();

    // Check for API key in headers or query params
    const apiKey =
      request.headers['x-api-key'] ||
      request.headers['authorization']?.replace('Bearer ', '') ||
      request.query.apiKey;

    if (!apiKey) {
      throw new UnauthorizedException(
        'API key is required. Provide it via X-API-Key header or Authorization: Bearer <key>',
      );
    }

    if (!this.getValidApiKeys().includes(apiKey)) {
      throw new UnauthorizedException('Invalid API key');
    }

    // Add user info to request for use in tools
    request.user = {
      apiKey,
      authenticated: true,
      timestamp: new Date().toISOString(),
    };

    return true;
  }
}

