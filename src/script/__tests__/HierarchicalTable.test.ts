import { beforeEach, describe, expect, test } from "vitest"
import HierarchicalTable from "../HierarchicalTable"
import HierarchicalItem from "../HierarchicalItem"
import { defaultHierarchicalItemInput } from "./HierarchicalItem.test"

let table: HierarchicalTable

describe("HierarchicalTable", () => {
  beforeEach(() => {
    table = new HierarchicalTable(hierarchicalItemsFixture)
  })
  test("when table has subitems, show only first level items when initialize", () => {
    expect(table.showItems()).toEqual([hierarchicalItemsFixture[0], hierarchicalItemsFixture[5]])
  })

  test("when open item, show all subitems of this item", () => {
    table.toggleItem(hierarchicalItemsFixture[0])

    const expectedItems = [
      hierarchicalItemsFixture[0], 
      hierarchicalItemsFixture[1], 
      hierarchicalItemsFixture[2],
      hierarchicalItemsFixture[5],
    ]

    expect(table.showItems()).toEqual(expectedItems)
  })

  test("when open subitem, show all subitems of this subitem", () => {
    table.toggleItem(hierarchicalItemsFixture[0])
    table.toggleItem(hierarchicalItemsFixture[2])

    expect(table.showItems()).toEqual(hierarchicalItemsFixture)
  })

  test("when try to open item that has no child, does nothing", () => {
    table.toggleItem(hierarchicalItemsFixture[0])
    table.toggleItem(hierarchicalItemsFixture[2])
    table.toggleItem(hierarchicalItemsFixture[3])

    expect(table.showItems()).toEqual(hierarchicalItemsFixture)
  })

  test('when close item, close all descendants of the item', () => {
    table.toggleItem(hierarchicalItemsFixture[0])
    table.toggleItem(hierarchicalItemsFixture[2])
    table.toggleItem(hierarchicalItemsFixture[0])

    const expectedItems = [
      hierarchicalItemsFixture[0], 
      hierarchicalItemsFixture[5],
    ]

    expect(table.showItems()).toEqual(expectedItems)
  })

  test('when close item alredy closed, do nothing', () => {
    table.toggleItem(hierarchicalItemsFixture[5])
    table.toggleItem(hierarchicalItemsFixture[5])

    const expectedItems = [
      hierarchicalItemsFixture[0], 
      hierarchicalItemsFixture[5],
    ]

    expect(table.showItems()).toEqual(expectedItems)
  })
})

const hierarchicalItemsFixture: HierarchicalItem[] = [
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.01"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.02"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.02.01"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "01.02.02"}),
  new HierarchicalItem({ ...defaultHierarchicalItemInput, eap: "02"}),
]
  