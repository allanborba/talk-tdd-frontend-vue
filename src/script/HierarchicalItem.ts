export default class HierarchicalItem {
  private eap: string
  private paid: number
  private progress: number
  
  constructor({eap, paid, progress}: {eap: string, paid: number, progress: number}) {
    this.eap = eap
    this.paid = paid
    this.progress = progress
  }

  getEap(): string {
    return this.eap
  }

  getTrend(): number {
    return this.paid / this.progress
  }

  setPaid(paid: number): void {
    this.paid = paid
  }

  setPhysicalProgress(progress: number): void {
    this.progress = progress
  }
}