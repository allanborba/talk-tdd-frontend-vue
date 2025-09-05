import HierarchicalItem from "./HierarchicalItem"
import type { HierarchicalItemInput } from "./HierarchicalItem"
import HierarchicalTable from "./HierarchicalTable"
import ItemPresenter from "./ItemPresenter"
import type Notifier from "./Notifier"

export default class HierarchicalTablePresenter {
  private table: HierarchicalTable
  private notifier: Notifier

  constructor(itemsInput: HierarchicalItemInput[], notifier: Notifier) {
    this.notifier = notifier
    this.table = new HierarchicalTable(itemsInput.map(item => new HierarchicalItem(item)))
  }

  getItems(): ItemPresenter[] {
    return this.table.showItems().map(i => new ItemPresenter(i))
  }

  toggleItem(item: ItemPresenter) {
    this.table.toggleItem(item.getItem())
    this.notifier.notifyChange()
  }

  itemCss(item: ItemPresenter): string {
    return this.table.isLastLevel(item.getItem()) ? "bold-row" : "expandable-row"
  }
}