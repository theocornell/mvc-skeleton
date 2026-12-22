export class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.view.render(this.model.getCount());
    this.view.bindIncrement(() => this.model.increment());
    this.view.bindReset(() => this.model.reset());
    this.model.events.subscribe("change", (count) => this.view.render(count));
  }
}
