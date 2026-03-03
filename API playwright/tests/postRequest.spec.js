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

    test('POST request - create post', async () => {
        const newPost = {
            title: 'Playwright API Test',
            body: 'Testing API with Playwright',
            userId: 1
        };

        const response = await apiContext.post('/posts', { data: newPost });
        expect(response.status()).toBe(201);

        const data = await response.json();
        expect(data).toMatchObject(newPost);
    });

    // Dispose API context after tests
    test.afterAll(async () => {
        await apiContext.dispose();
    });
});
