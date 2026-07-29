import { EventEmitter } from 'events';

class TypedEventBus extends EventEmitter {
  public emitEvent<T>(event: string, payload: T): boolean {
    return this.emit(event, payload);
  }

  public onEvent<T>(event: string, listener: (payload: T) => void | Promise<void>): this {
    return this.on(event, async (payload: T) => {
      try {
        await listener(payload);
      } catch (error) {
        console.error(`[EventBus Error] Failed handling event "${event}":`, error);
      }
    });
  }
}

export const EventBus = new TypedEventBus();
