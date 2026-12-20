export class PubSub {
  constructor() {
    this.chats = {};
  }

  subscribe(event, handler) {
    if (!this.chats[event]) {
      this.chats[event] = [];
    }
    this.chats[event].push(handler);

    return () => {
      this.chats[event] = this.chats[event].filter((h) => h !== handler);
    };
  }

  publish(event, data) {
    const handlers = this.chats[event];
    if (!handlers) return;
    handlers.forEach((handler) => {
      handler(data);
    });
  }
}
