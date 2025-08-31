import type HierarchicalItem from "./HierarchicalItem";

export default class HierarchicalTable {
  private items: HierarchicalItem[]

  constructor(items: HierarchicalItem[]) {
    this.items = items
  }

  showItems(): HierarchicalItem[] {
    return this.items.filter(i => i.getEap().split(".").length === 1)
  }
}