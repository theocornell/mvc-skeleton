import { Model } from "./model.js";
const model = new Model();
model.events.subscribe("change", (count) => console.log("count is now", count));
model.increment();
model.increment();
model.reset();
