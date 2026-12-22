import { test } from "node:test";
import assert from "node:assert/strict";
import { PubSub } from "../js/pubsub.js";

test("Subscriber recieves published data", () => {
  const bus = new PubSub();
  const received = [];
  bus.subscribe("test", (data) => received.push(data));
  bus.publish("test", 42);
  assert.deepEqual(received, [42]);
});

test("Every subscriber to an event gets called", () => {
  const bus = new PubSub();
  const Areceived = [];
  const Breceived = [];
  bus.subscribe("test", (data) => Areceived.push(data));
  bus.subscribe("test", (data) => Breceived.push(data));
  bus.publish("test", 42);
  assert.deepEqual(Areceived, [42]);
  assert.deepEqual(Breceived, [42]);
});

test("Unsubscribing one subscriber doesn't affect other subscribers", () => {
  const bus = new PubSub();
  const Areceived = [];
  const Breceived = [];
  const unsubscribeA = bus.subscribe("test", (data) => Areceived.push(data));
  bus.subscribe("test", (data) => Breceived.push(data));
  unsubscribeA();
  bus.publish("test", 42);
  assert.deepEqual(Areceived, []);
  assert.deepEqual(Breceived, [42]);
});

test("Publishing an event no one subscribed to does not throw", () => {
  const bus = new PubSub();
  assert.doesNotThrow(() => bus.publish("test", 42));
});
