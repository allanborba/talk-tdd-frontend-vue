type HierarchicalItemInput = {
  eap: string
  paid: number
  progress: number
}

export default class HierarchicalItem {
  private eap: string
  private paid: number
  private progress: number
  
  constructor(input: HierarchicalItemInput) {
    this.eap = input.eap
    this.paid = input.paid
    this.progress = input.progress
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