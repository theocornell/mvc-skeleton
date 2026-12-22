import { PubSub } from "./pubsub.js";

export class Model {
  constructor() {
    this.events = new PubSub();
    this.count = 0;
  }

  increment() {
    this.count += 1;
    this.notify();
  }

  reset() {
    this.count = 0;
    this.notify();
  }

  getCount() {
    return this.count;
  }

  notify() {
    this.events.publish("change", this.count);
  }
}
