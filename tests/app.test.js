
const test = require("node:test");
const assert = require("node:assert");

test("Health endpoint response", async () => {
    const response = await fetch(
        "http://localhost:3000/health"
    );

    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.status, "healthy");
});
