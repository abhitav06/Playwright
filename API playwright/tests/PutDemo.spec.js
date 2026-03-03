import { expect, test } from "@playwright/test";


test('Put request', async ({ request }) => {

    const response = await request.put("https://jsonplaceholder.typicode.com/posts/1", {
        data: {
            title: 'Updated Title',
            body: 'Updated Body',
            userId: 2
        }
    });

    console.log(await response.json());
    expect(response.status()).toBe(200)

});