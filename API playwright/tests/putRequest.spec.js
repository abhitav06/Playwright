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

    test('PUT request - update post', async () => {
        const updatedPost = {
            id: 1,
            title: 'Updated Title',
            body: 'Updated Body',
            userId: 2
        };

        const response = await apiContext.put('/posts/1', { data: updatedPost });
        expect(response.ok()).toBeTruthy();

        const data = await response.json();
        expect(data).toMatchObject(updatedPost);
    });


    // Dispose API context after tests
    test.afterAll(async () => {
        await apiContext.dispose();
    });
});
