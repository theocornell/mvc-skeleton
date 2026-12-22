import { test } from "node:test";
import assert from "node:assert/strict";
import { Model } from "../js/model.js";

test("New model starts at 0", () => {
  const m = new Model();
  assert.equal(m.getCount(), 0);
});

test("Calling increment twice gives a count of 2", () => {
  const m = new Model();
  m.increment();
  m.increment();
  assert.equal(m.getCount(), 2);
});

test("Reset brings count down to 0", () => {
  const m = new Model();
  m.increment();
  m.reset();
  assert.equal(m.getCount(), 0);
});
