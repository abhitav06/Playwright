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

    //GET request
    //https://jsonplaceholder.typicode.com/posts/1
    /*     test('GET request - fetch posts', async () => {
            const response = await apiContext.get('/posts/1');
            expect(response.ok()).toBeTruthy();
    
            const data = await response.json();
    
            expect(data).toHaveProperty('id', 1);
            expect(data).toHaveProperty('title');
        }); */



    //POST request
    test('POST request - create post', async () => {
        const newPost = {
            title: 'Playwright API Test',
            body: 'Testing API with Playwright',
            userId: 1,
            id: 101
        };

        const response = await apiContext.post('/posts', { data: newPost });
        expect(response.status()).toBe(201);

        const data = await response.json();
        expect(data).toMatchObject(newPost);
    });

    test('POST request - create post2', async () => {
        const newPost1 = {
            title: 'Playwright API Test2',
            body: 'Testing API with Playwright2',
            userId2: 1,
            id: 102
        };

        const response1 = await apiContext.post('/posts', { data1: newPost1 });
        expect(response1.status()).toBe(201);

        const data1 = await response1.json();
        expect(data1).toMatchObject(newPost1);
    });


    // Dispose API context after tests
    test.afterAll(async () => {
        await apiContext.dispose();
    });
});
