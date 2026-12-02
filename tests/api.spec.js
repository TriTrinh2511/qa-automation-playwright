// API tests bằng Playwright request - không cần UI
// Dùng JSONPlaceholder (API demo miễn phí) để luyện GET/POST + validate status/body
const { test, expect } = require('@playwright/test');

const API_BASE = 'https://jsonplaceholder.typicode.com';

test.describe('API - JSONPlaceholder', () => {
  test('GET /posts/1 trả 200 và đúng userId + id', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/1`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(body.title).toBeTruthy();
  });

  test('GET /users trả về danh sách, user đầu tiên có email', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0].email).toContain('@');
  });

  test('POST /posts tạo mới trả 201 và có id', async ({ request }) => {
    const response = await request.post(`${API_BASE}/posts`, {
      data: { title: 'Playwright API test', body: 'Tri test API', userId: 1 },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('Playwright API test');
    expect(body.id).toBeTruthy();
  });

  test('GET /posts/999999 trả 404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/999999`);
    expect(response.status()).toBe(404);
  });
});
