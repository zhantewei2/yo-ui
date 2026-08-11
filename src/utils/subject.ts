type Listener<T> = (value: T) => void

export class Subject<T> {
  private listeners: Listener<T>[] = []

  subscribe(listener: Listener<T>): { unsubscribe: () => void } {
    this.listeners.push(listener)
    return {
      unsubscribe: () => {
        this.listeners = this.listeners.filter(l => l !== listener)
      }
    }
  }

  next(value: T): void {
    for (const l of this.listeners) l(value)
  }
}
