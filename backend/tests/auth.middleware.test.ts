import test from 'node:test';
import assert from 'node:assert/strict';
import { authMiddleware } from '../src/middlewares/headerMiddleware';

test('authMiddleware should reject requests with no bearer token', async () => {
  const req = { headers: {} } as any;
  const res = {
    status: (code: number) => ({
      json: (payload: any) => ({ code, payload }),
    }),
  } as any;

  const next = () => {
    throw new Error('next should not be called');
  };

  const result = await authMiddleware(req, res, next);
  assert.deepEqual(result, { code: 401, payload: { message: 'Token missing' } });
});
