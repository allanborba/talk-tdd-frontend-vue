export default class HierarchicalItem {
  private eap: string
  private paid: number = 0
  private progress: number = 0
  
  constructor(eap: string) {
    this.eap = eap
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