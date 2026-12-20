import { PubSub } from "./pubsub.js";
const bus = new PubSub();
const unsubscribeA = bus.subscribe("test", (data) =>
  console.log("A got:", data),
);
bus.subscribe("test", (data) => console.log("B got:", data));

bus.publish("test", 1); // A and B
unsubscribeA();
bus.publish("test", 2); // only B
