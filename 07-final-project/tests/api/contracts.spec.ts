import { expect, test } from '../../fixtures/test-fixtures';
import { customerFactory, uniqueEmail } from '../../test-data/factories';

test('G1/G5 - registration and login expose a safe profile', async ({ authApi }) => {
  const customer = customerFactory();
  const registered = await authApi.register(customer.name, customer.email, customer.password);

  expect(registered.status).toBe(201);
  expect(registered.body).toMatchObject({ name: customer.name, email: customer.email, role: 'customer' });
  expect(registered.body).not.toHaveProperty('password');

  const loggedIn = await authApi.login(customer.email, customer.password);
  expect(loggedIn.status).toBe(200);
  expect(loggedIn.body.token).toBeTruthy();

  const profile = await authApi.me(loggedIn.body.token);
  expect(profile.status).toBe(200);
  expect(profile.body).toMatchObject({ id: registered.body.id, email: customer.email });
  expect(profile.body).not.toHaveProperty('password');
});

test('G2 - protected endpoints reject guests and wrong roles', async ({ cartApi, booksApi, customer }) => {
  const guestCart = await cartApi.get('');
  expect(guestCart.status).toBe(401);
  expect(guestCart.body).toMatchObject({ error: 'Authentication required' });

  const forbidden = await booksApi.create(customer.token, {
    title: 'Forbidden Book',
    author: 'Test',
    genre: 'Kids',
    price: 5,
    stock: 1,
  });
  expect(forbidden.status).toBe(403);
  expect(forbidden.body).toMatchObject({ error: 'Admin role required' });
});

test('G3 - invalid and duplicate registration return helpful errors', async ({ authApi }) => {
  const invalid = await authApi.register('A', 'not-an-email', 'short');
  expect(invalid.status).toBe(400);
  expect(invalid.body).toMatchObject({ error: expect.stringContaining('Name') });

  const email = uniqueEmail();
  const first = await authApi.register('Valid Customer', email, 'Valid1234');
  expect(first.status).toBe(201);
  const duplicate = await authApi.register('Another Customer', email, 'Another1234');
  expect(duplicate.status).toBe(409);
  expect(duplicate.body).toMatchObject({ error: 'Email is already registered' });
});
