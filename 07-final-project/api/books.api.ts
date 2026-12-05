import { APIRequestContext } from '@playwright/test';
import { ApiResult, readJson } from './response';
import { Book } from './types';

export interface CreateBookInput {
  title: string;
  author: string;
  genre: string;
  price: number;
  stock: number;
  description?: string;
}

export class BooksApi {
  constructor(private readonly request: APIRequestContext) {}

  private headers(token: string): { Authorization: string } {
    return { Authorization: `Bearer ${token}` };
  }

  async search(search = '', genre = ''): Promise<ApiResult<Book[]>> {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (genre) params.set('genre', genre);
    return readJson<Book[]>(await this.request.get(`/api/books?${params}`));
  }

  async get(id: number): Promise<ApiResult<Book>> {
    return readJson<Book>(await this.request.get(`/api/books/${id}`));
  }

  async create(token: string, input: CreateBookInput): Promise<ApiResult<Book>> {
    return readJson<Book>(await this.request.post('/api/books', {
      headers: this.headers(token),
      data: input,
    }));
  }

  async updateStock(token: string, id: number, stock: number): Promise<ApiResult<Book>> {
    return readJson<Book>(await this.request.patch(`/api/books/${id}`, {
      headers: this.headers(token),
      data: { stock },
    }));
  }

  async delete(token: string, id: number): Promise<ApiResult<undefined>> {
    return readJson<undefined>(await this.request.delete(`/api/books/${id}`, {
      headers: this.headers(token),
    }));
  }
}
