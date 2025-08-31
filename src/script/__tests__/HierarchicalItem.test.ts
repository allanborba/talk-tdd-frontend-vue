import { describe, test, expect } from "vitest"
import HierarchicalItem, { type HierarchicalItemInput } from "../HierarchicalItem"

describe("HierarchicalItem", () => {
  test("when initialize item, show EAP code", () => {
    const item: HierarchicalItem = hierarchicalItemFixture
   
    expect(item.getEap()).toBe("01")
  })

  test("when item 100 budgeted, 70 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = hierarchicalItemFixture

    expect(item.getTrend()).toBe(140)
  })

  test("when item 100 budgeted, 30 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = new HierarchicalItem({ ...defaultHierarchicalItemInput, paid: 30 })

    expect(item.getTrend()).toBe(60)
  })
})

export const defaultHierarchicalItemInput: HierarchicalItemInput = {
  eap: "01",
  paid: 70,
  progress: 0.5,
}

export const hierarchicalItemFixture: HierarchicalItem = new HierarchicalItem(defaultHierarchicalItemInput)
  