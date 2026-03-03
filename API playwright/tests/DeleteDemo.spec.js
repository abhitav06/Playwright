import { expect, test } from "@playwright/test";


test("Delete request", async ({ request }) => {

    const response = await request.delete("https://jsonplaceholder.typicode.com/posts/1");

    console.log(await response.json());
    expect(response.status()).toBe(200);

});