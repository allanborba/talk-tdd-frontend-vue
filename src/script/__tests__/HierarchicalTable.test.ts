import { describe, expect, test } from "vitest"
import HierarchicalTable from "../HierarchicalTable"
import HierarchicalItem from "../HierarchicalItem"
import { hierarchicalItemFixture } from "./HierarchicalItem.test"


describe("HierarchicalTable", () => {
  test("when initialize table, show only first level items", () => {
    const items: HierarchicalItem[] = [
      hierarchicalItemFixture,
      hierarchicalItemFixture,
    ]

    const table: HierarchicalTable = new HierarchicalTable(items)

    expect(table.showItems()).toEqual(items)
  })
})