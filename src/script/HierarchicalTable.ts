import type HierarchicalItem from "./HierarchicalItem";

export default class HierarchicalTable {
  private items: HierarchicalItem[]
  private showingItems: HierarchicalItem[]
  private openedCodes: Set<string> = new Set()

  constructor(items: HierarchicalItem[]) {
    this.items = items
    this.showingItems = this.items.filter(i => i.isRoot())
  }

  showItems(): HierarchicalItem[] {
    return this.showingItems
  }

  toggleItem(item: HierarchicalItem): void {
    if (this.openedCodes.has(item.getEap())) this.closeItem(item)
    else this.openItem(item);
  }

  isLastLevel(item: HierarchicalItem): boolean {
    return this.items.filter(i => i.isChildOf(item.getEap())).length === 0
  }

  private closeItem(item: HierarchicalItem) {
    this.openedCodes.delete(item.getEap())
    this.showingItems = this.showingItems.filter(i => !i.isDescendantOf(item.getEap()));
  }

  private openItem(item: HierarchicalItem) {
    const children = this.items.filter(i => i.isChildOf(item.getEap()));
    if (children.length === 0) return;
    
    this.openedCodes.add(item.getEap())

    const index = this.showingItems.indexOf(item);
    const untilCurrentItem = this.showingItems.slice(0, index);
    const afterCurrentItem = this.showingItems.slice(index + 1);

    this.showingItems = [...untilCurrentItem, item, ...children, ...afterCurrentItem];
  }
}