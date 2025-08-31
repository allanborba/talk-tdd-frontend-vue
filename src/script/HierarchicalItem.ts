export type HierarchicalItemInput = {
  eap: string
  paid: number
  progress: number
  budget: number
}

export default class HierarchicalItem {
  private eap: string
  private paid: number
  private progress: number
  private budget: number
    
  constructor(input: HierarchicalItemInput) {
    this.eap = input.eap
    this.paid = input.paid
    this.progress = input.progress
    this.budget = input.budget
  }

  getEap(): string {
    return this.eap
  }

  getTrend(): number {
    if (this.progress === 0) return this.paid + this.budget
    if (this.paid === 0) return this.budget

    return this.paid / this.progress
  }

  isRoot(): boolean {
    return this.getEap().split(".").length === 1
  }
  
  isChildOf(parentEap: string): boolean {
    return this.getEap().startsWith(parentEap)
  }
}