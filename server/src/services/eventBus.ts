type Listener = (event: string, payload: unknown) => void;

class EventBus {
  private listeners = new Set<Listener>();

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  publish(event: string, payload: unknown) {
    for (const listener of this.listeners) {
      listener(event, payload);
    }
  }
}

export const eventBus = new EventBus();
