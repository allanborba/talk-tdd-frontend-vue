import { describe, expect, test } from "vitest"
import HierarchicalTable from "../HierarchicalTable"
import HierarchicalItem from "../HierarchicalItem"
import { defaultHierarchicalItemInput } from "./HierarchicalItem.test"


describe("HierarchicalTable", () => {
  test("when table has subitems, show only first level items when initialize", () => {
    const table: HierarchicalTable = new HierarchicalTable(hierarchicalItemsFixture)

    expect(table.showItems()).toEqual([hierarchicalItemsFixture[0], hierarchicalItemsFixture[3]])
  })

  test("when set closed item to show subitems, show all subitems of this item", () => {
    const table: HierarchicalTable = new HierarchicalTable(hierarchicalItemsFixture)
    
    table.openItem(hierarchicalItemsFixture[0])

    expect(table.showItems()).toEqual(hierarchicalItemsFixture)
  })
})

const hierarchicalItemsFixture: HierarchicalItem[] = [
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.01"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.02"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "02"}),
]
  