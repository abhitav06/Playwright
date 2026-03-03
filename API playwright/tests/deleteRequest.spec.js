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

    test('DELETE request - delete post', async () => {
        const response = await apiContext.delete('/posts/101');
        expect(response.status()).toBe(200);
    });


    // Dispose API context after tests
    test.afterAll(async () => {
        await apiContext.dispose();
    });
});
