export class View {
  constructor() {
    this.countText = document.getElementById("countText");
    this.addButton = document.getElementById("addButton");
    this.resetButton = document.getElementById("resetButton");
  }

  render(count) {
    this.countText.textContent = count;
  }

  bindIncrement(handler) {
    this.addButton.addEventListener("click", handler);
  }

  bindReset(handler) {
    this.resetButton.addEventListener("click", handler);
  }
}
