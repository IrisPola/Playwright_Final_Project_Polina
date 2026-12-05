import { randomUUID } from 'node:crypto';
import { CreateBookInput } from '../api/books.api';
import { ShippingAddress } from '../api/types';

export function uniqueEmail(role: 'customer' | 'admin' = 'customer'): string {
  return `${role}-${randomUUID()}@booknest.test`;
}

export function customerFactory() {
  const id = randomUUID();
  return {
    name: `Customer ${id.slice(0, 8)}`,
    email: `${id}@booknest.test`,
    password: 'Test1234!',
  };
}

export function bookFactory(overrides: Partial<CreateBookInput> = {}): CreateBookInput {
  const id = randomUUID();
  return {
    title: `QA Book ${id.slice(0, 8)}`,
    author: `QA Author ${id.slice(0, 8)}`,
    genre: 'Technology',
    price: 18,
    stock: 20,
    description: 'A unique test book.',
    ...overrides,
  };
}

export function shippingFactory(overrides: Partial<ShippingAddress> = {}): ShippingAddress {
  return {
    fullName: 'Test Customer',
    address: '1 Test Street',
    city: 'Sofia',
    postcode: '1000',
    ...overrides,
  };
}
