export class QueueRun<T = any> {
  private promise: Promise<T>
  private resolveFn!: (val: T) => void

  constructor() {
    this.promise = new Promise(r => { this.resolveFn = r })
  }

  refresh() {
    this.promise = new Promise(r => { this.resolveFn = r })
  }

  end(value: T) {
    this.resolveFn(value)
  }

  err(reason: any) {
    // silent
  }

  async awaitPromise(): Promise<T> {
    return this.promise
  }
}
