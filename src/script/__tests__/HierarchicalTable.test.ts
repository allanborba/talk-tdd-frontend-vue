import { describe, expect, test } from "vitest"
import HierarchicalTable from "../HierarchicalTable"
import HierarchicalItem from "../HierarchicalItem"


describe("HierarchicalTable", () => {
  test("nothing", () => {
    expect(true).toBe(true)
  })
  
  test("when initialize table, show only first level items", () => {
    const items: HierarchicalItem[] = [
      new HierarchicalItem("01"),
      new HierarchicalItem("02")
    ]

    const table: HierarchicalTable = new HierarchicalTable(items)

    expect(table.showItems()).toEqual(items)
  })
})