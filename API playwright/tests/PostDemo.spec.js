import { expect, test } from "@playwright/test";

test('Post request', async ({ request }) => {

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: { "name": "AbhiTav", "School": "Moze school" },
        headers: { "Accept": "application/json" }
    });
    console.log(await response.json());
    expect(response.status()).toBe(201);

    var res = response.json();
    var useid = res.id;


});