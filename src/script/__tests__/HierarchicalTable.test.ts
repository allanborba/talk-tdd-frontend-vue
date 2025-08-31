import { describe, expect, test } from "vitest"
import HierarchicalTable from "../HierarchicalTable"
import HierarchicalItem from "../HierarchicalItem"
import { defaultHierarchicalItemInput } from "./HierarchicalItem.test"


describe("HierarchicalTable", () => {
  test("when table has subitems, show only first level items when initialize", () => {
    const items: HierarchicalItem[] = [
      new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01"}),
      new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.01"}),
      new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "02"}),
    ]

    const table: HierarchicalTable = new HierarchicalTable(items)

    expect(table.showItems()).toEqual([items[0], items[2]])
  })
})