const test = require("node:test");
const assert = require("node:assert");
const { sum } = require("./sum");

test("adds two numbers", () => {
  assert.strictEqual(sum(2, 3), 4);
});

test("handles negative numbers", () => {
  assert.strictEqual(sum(-2,1),-1);
});
