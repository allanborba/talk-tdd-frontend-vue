import type HierarchicalItem from "./HierarchicalItem";

export default class HierarchicalTable {
  private items: HierarchicalItem[]
  private showingItems: HierarchicalItem[]

  constructor(items: HierarchicalItem[]) {
    this.items = items
    this.showingItems = this.items.filter(i => i.isRoot())
  }

  showItems(): HierarchicalItem[] {
    return this.showingItems
  }

  openItem(item: HierarchicalItem): void {
    const children = this.items.filter(i => i.getEap().startsWith(item.getEap()))
    
    const index = this.showingItems.indexOf(item)
    const untilCurrentItem = this.showingItems.slice(0, index)
    const afterCurrentItem = this.showingItems.slice(index + 1)

    this.showingItems = [...untilCurrentItem, ...children, ...afterCurrentItem]
  }
}