import { EventEmitter } from 'events';

class TypedEventBus extends EventEmitter {
  emitEvent(event, payload) {
    return this.emit(event, payload);
  }

  onEvent(event, listener) {
    return this.on(event, async (payload) => {
      try {
        await listener(payload);
      } catch (error) {
        console.error(`[EventBus Error] Failed handling event "${event}":`, error);
      }
    });
  }
}

export const EventBus = new TypedEventBus();
