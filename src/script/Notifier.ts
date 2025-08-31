type NotifierCallback = () => void

export default class Notifier {
  protected observers: Set<NotifierCallback>

  constructor() {
    this.observers = new Set()
  }

  subscribe(callback: NotifierCallback) {
    this.observers.add(callback)
    return (): boolean => this.observers.delete(callback)
  }

  unsubscribe(callback?: NotifierCallback): void {
    if (callback) {
      this.observers.delete(callback)
    } else {
      this.observers.clear()
    }
  }

  notifyChange(): void {
    this.observers.forEach((callback: () => void) => callback())
  }
}