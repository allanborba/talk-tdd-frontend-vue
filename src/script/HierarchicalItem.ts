export type HierarchicalItemInput = {
  eap: string
  description: string
  paid: number
  progress: number
  budget: number
}

export default class HierarchicalItem {
  private eap: string
  private description: string
  private paid: number
  private progress: number
  private budget: number
    
  constructor(input: HierarchicalItemInput) {
    this.eap = input.eap
    this.description = input.description
    this.paid = input.paid
    this.progress = input.progress
    this.budget = input.budget
  }

  getEap(): string {
    return this.eap
  }

  getDescription(): string {
    return this.description
  }

  getPaid(): number {
    return this.paid
  }

  getProgress(): number {
    return this.progress
  }

  getBudget(): number {
    return this.budget
  }

  getTrend(): number {
    if (this.progress === 0) return this.paid + this.budget
    if (this.paid === 0) return this.budget

    return this.paid / this.progress
  }

  getDeviation(): number {
    return this.getTrend() - this.budget
  }

  isRoot(): boolean {
    return this.getEap().split(".").length === 1
  }

  isChildOf(parentEap: string): boolean {
    const splitedCode = this.getEap().split(".")
    splitedCode.pop()

    return splitedCode.join(".") === parentEap
  }

  isDescendantOf(parentEap: string): boolean {
    if (parentEap === this.getEap()) return false

    return this.getEap().startsWith(parentEap)
  }
}