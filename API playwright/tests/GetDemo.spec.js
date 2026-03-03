import { expect, request, test } from "@playwright/test";


test('get request', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    var jsonresonse = await response.json();
    console.log(jsonresonse);
    expect(response.status()).toBe(200);

});