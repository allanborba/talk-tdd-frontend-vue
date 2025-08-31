import HierarchicalItem from "./HierarchicalItem"
import type { HierarchicalItemInput } from "./HierarchicalItem"
import HierarchicalTable from "./HierarchicalTable"
import ItemPresenter from "./ItemPresenter"

export default class HierarchicalTablePresenter {
  private table: HierarchicalTable

  constructor(itemsInput: HierarchicalItemInput[]) {
    this.table = new HierarchicalTable(itemsInput.map(item => new HierarchicalItem(item)))
  }

  getItems(): ItemPresenter[] {
    return this.table.showItems().map(i => new ItemPresenter(i))
  }

  toggleItem(item: ItemPresenter) {
    this.table.toggleItem(item.getItem())
  }
}