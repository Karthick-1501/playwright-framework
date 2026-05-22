// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Example API tests", () => {
  test("Should fetch a successful response", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    expect(response.ok()).toBeTruthy();
    
    const body = await response.json();
    expect(body).toHaveProperty("id", 1);
  });
});
