import { describe, test, expect } from "vitest"
import HierarchicalItem, { type HierarchicalItemInput } from "../HierarchicalItem"

describe("HierarchicalItem", () => {
  test("when initialize item, show all properties", () => {
    const item: HierarchicalItem = hierarchicalItemFixture
   
    expect(item.getEap()).toBe("01")
    expect(item.getDescription()).toBe("Item 01")
    expect(item.getPaid()).toBe(70)
    expect(item.getProgress()).toBe(0.5)
    expect(item.getBudget()).toBe(100)
    expect(item.getTrend()).toBe(140)
    expect(item.getDeviation()).toBe(40)
  })

  test("when item 100 budgeted, 70 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = hierarchicalItemFixture

    expect(item.getTrend()).toBe(140)
  })

  test("when item 100 budgeted, 30 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, paid: 30 })

    expect(item.getTrend()).toBe(60)
  })

  test("when item has 100% of progress, the trend is the same as paid", () => {
    const item: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, progress: 1 })

    expect(item.getTrend()).toBe(70)
  })

  test("when item has 0% of progress, the trend is the same as paid plus budget", () => {
    const item: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, progress: 0 })

    expect(item.getTrend()).toBe(170)
  })

  test("when paid is zero, the trend is the same as budget", () => {
    const item: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, paid: 0 })

    expect(item.getTrend()).toBe(100)
  })

  test("deviation is the difference between trend and budget", () => {
    const item1: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput })
    const item2: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, paid: 30 })
    const item3: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, progress: 1 })
    const item4: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, progress: 0 })
    const item5: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, paid: 0 })


    expect(item1.getDeviation()).toBe(40)
    expect(item2.getDeviation()).toBe(-40)
    expect(item3.getDeviation()).toBe(-30)
    expect(item4.getDeviation()).toBe(70)
    expect(item5.getDeviation()).toBe(0)
  })
})

export const defaultHierarchicalItemInput: HierarchicalItemInput = {
  eap: "01",
  description: "Item 01",
  paid: 70,
  progress: 0.5,
  budget: 100,
}

export const hierarchicalItemFixture: HierarchicalItem = new HierarchicalItem(defaultHierarchicalItemInput)
  