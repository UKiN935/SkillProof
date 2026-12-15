import test from 'node:test';
import assert from 'node:assert/strict';
import { apiRequest, closeTestServer } from './testHelper.js';

test('Authentication & Authorization Suite', async (t) => {
  const uniqueEmail = `test-${Date.now()}@skillproof.dev`;

  await t.test('POST /api/auth/register - successfully registers candidate', async () => {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: {
        name: 'Test Candidate',
        email: uniqueEmail,
        password: 'secure-password-123',
        role: 'Candidate'
      }
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.user.email, uniqueEmail);
    assert.equal(res.body.data.user.role, 'Candidate');
    assert.ok(res.body.data.token, 'Token must be issued');
    assert.equal(res.body.data.user.passwordHash, undefined, 'Password hash must never be returned');
  });

  await t.test('POST /api/auth/register - rejects duplicate email with 409', async () => {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: {
        name: 'Duplicate Candidate',
        email: uniqueEmail,
        password: 'secure-password-123',
        role: 'Candidate'
      }
    });

    assert.equal(res.status, 409);
    assert.equal(res.body.success, false);
  });

  await t.test('POST /api/auth/register - rejects self-registration as Admin with 400', async () => {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: {
        name: 'Hacker',
        email: `hacker-${Date.now()}@dev.com`,
        password: 'password123',
        role: 'Admin'
      }
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  await t.test('POST /api/auth/login - succeeds with correct password', async () => {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: {
        email: uniqueEmail,
        password: 'secure-password-123'
      }
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token);
  });

  await t.test('POST /api/auth/login - fails with incorrect password with 401', async () => {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: {
        email: uniqueEmail,
        password: 'wrong-password'
      }
    });

    assert.equal(res.status, 401);
    assert.equal(res.body.success, false);
  });

  await t.test('GET /api/auth/me - requires valid token', async () => {
    const unauth = await apiRequest('/auth/me');
    assert.equal(unauth.status, 401);

    const auth = await apiRequest('/auth/me', { token: 'demo-token-alex-candidate-st1' });
    assert.equal(auth.status, 200);
    assert.equal(auth.body.data.user.name, 'Alex Morgan');
  });
});
