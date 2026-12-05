import { APIRequestContext } from '@playwright/test';
import { ApiResult, readJson } from './response';
import { Order, ShippingAddress } from './types';

export class OrdersApi {
  constructor(private readonly request: APIRequestContext) {}

  private headers(token: string): { Authorization: string } {
    return { Authorization: `Bearer ${token}` };
  }

  async create(token: string, shipping: ShippingAddress, promoCode?: string): Promise<ApiResult<Order>> {
    return readJson<Order>(await this.request.post('/api/orders', {
      headers: this.headers(token),
      data: { shipping, promoCode },
    }));
  }

  async get(token: string, id: number): Promise<ApiResult<Order>> {
    return readJson<Order>(await this.request.get(`/api/orders/${id}`, {
      headers: this.headers(token),
    }));
  }

  async cancel(token: string, id: number): Promise<ApiResult<Order>> {
    return readJson<Order>(await this.request.post(`/api/orders/${id}/cancel`, {
      headers: this.headers(token),
    }));
  }
}
