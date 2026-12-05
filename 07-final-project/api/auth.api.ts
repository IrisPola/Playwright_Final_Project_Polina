import { APIRequestContext } from '@playwright/test';
import { ApiResult, readJson } from './response';
import { User } from './types';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async register(name: string, email: string, password: string): Promise<ApiResult<User>> {
    return readJson<User>(await this.request.post('/api/auth/register', {
      data: { name, email, password },
    }));
  }

  async login(email: string, password: string): Promise<ApiResult<{ token: string; user: User }>> {
    return readJson<{ token: string; user: User }>(await this.request.post('/api/auth/login', {
      data: { email, password },
    }));
  }

  async me(token: string): Promise<ApiResult<User>> {
    return readJson<User>(await this.request.get('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    }));
  }

  async logout(token: string): Promise<ApiResult<undefined>> {
    return readJson<undefined>(await this.request.post('/api/auth/logout', {
      headers: { Authorization: `Bearer ${token}` },
    }));
  }
}
