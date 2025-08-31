export default class HierarchicalItem {
  private eap: string
  
  constructor(eap: string) {
    this.eap = eap
  }

  getEap(): string {
    return this.eap
  }

  getTrend(): number {
    return 140
  }
}