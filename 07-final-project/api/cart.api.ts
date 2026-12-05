import { APIRequestContext } from '@playwright/test';
import { ApiResult, readJson } from './response';
import { Cart } from './types';

export class CartApi {
  constructor(private readonly request: APIRequestContext) {}

  private headers(token: string): { Authorization: string } {
    return { Authorization: `Bearer ${token}` };
  }

  async get(token: string, promo?: string): Promise<ApiResult<Cart>> {
    const path = promo ? `/api/cart?promo=${encodeURIComponent(promo)}` : '/api/cart';
    return readJson<Cart>(await this.request.get(path, { headers: this.headers(token) }));
  }

  async add(token: string, bookId: number, quantity = 1): Promise<ApiResult<Cart>> {
    return readJson<Cart>(await this.request.post('/api/cart/items', {
      headers: this.headers(token),
      data: { bookId, quantity },
    }));
  }

  async update(token: string, bookId: number, quantity: number): Promise<ApiResult<Cart>> {
    return readJson<Cart>(await this.request.patch(`/api/cart/items/${bookId}`, {
      headers: this.headers(token),
      data: { quantity },
    }));
  }

  async remove(token: string, bookId: number): Promise<ApiResult<Cart>> {
    return readJson<Cart>(await this.request.delete(`/api/cart/items/${bookId}`, {
      headers: this.headers(token),
    }));
  }
}
