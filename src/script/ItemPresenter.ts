import FormatterHelper from "./FormatterHelper"
import type HierarchicalItem from "./HierarchicalItem"

export default class ItemPresenter {
  private item: HierarchicalItem

  constructor(item: HierarchicalItem) {
    this.item = item
  }

  getItem(): HierarchicalItem {
    return this.item
  }

  presentErp(): string {
    return this.item.getEap()
  }

  presentDescription(): string {
    return this.item.getDescription()
  }

  presentBudget(): string {
    return FormatterHelper.formatMoney(this.item.getBudget())
  }

  presentPhysicalProgress(): string {
    return FormatterHelper.formatPercentage(this.item.getProgress())
  }

  presentPaid(): string {
    return FormatterHelper.formatMoney(this.item.getPaid())
  }

  presentTrend(): string {
    return FormatterHelper.formatMoney(this.item.getTrend())
  }

  presentDeviation(): string {
    return FormatterHelper.formatMoney(this.item.getDeviation())
  }

  getDeviationColor(): string {
    return this.item.getTrend() > this.item.getBudget() ? "red" : "green"
  }
}