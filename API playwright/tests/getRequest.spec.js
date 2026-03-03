import { test, expect, request } from '@playwright/test';

test.describe('API Testing with Playwright', () => {
    let apiContext;

    // Create API context before tests
    test.beforeAll(async ({ playwright }) => {
        apiContext = await request.newContext({
            baseURL: 'https://jsonplaceholder.typicode.com',
            extraHTTPHeaders: {
                'Content-Type': 'application/json'
            }
        });
    });

    test('GET request - fetch posts', async () => {
        const response = await apiContext.get('/posts/1');
        expect(response.ok()).toBeTruthy();

        const data = await response.json();

        expect(data).toHaveProperty('id', 1);
        expect(data).toHaveProperty('title');
    });

    // Dispose API context after tests
    test.afterAll(async () => {
        await apiContext.dispose();
    });
});
