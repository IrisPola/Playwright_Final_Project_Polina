import { APIResponse } from '@playwright/test';

export interface ApiResult<T> {
  status: number;
  body: T;
  response: APIResponse;
}

export async function readJson<T>(response: APIResponse): Promise<ApiResult<T>> {
  const status = response.status();
  let body: T;
  if (response.status() === 204) {
    body = undefined as T;
  } else {
    body = await response.json();
  }
  return { status, body, response };
}
