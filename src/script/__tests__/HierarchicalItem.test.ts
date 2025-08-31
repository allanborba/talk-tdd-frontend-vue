import { describe, test, expect } from "vitest"
import HierarchicalItem from "../HierarchicalItem"

describe("HierarchicalItem", () => {
  test("when initialize item, show EAP code", () => {
    const item: HierarchicalItem = hierarchicalItemFixture
   
    expect(item.getEap()).toBe("01")
  })

  test("when item 100 budgeted, 70 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = hierarchicalItemFixture
    item.setPaid(70)
    item.setPhysicalProgress(0.5)

    expect(item.getTrend()).toBe(140)
  })

  test("when item 100 budgeted, 30 paid, 50% physical progress, the trend is 140", () => {
    const item: HierarchicalItem = hierarchicalItemFixture
    item.setPaid(30)
    item.setPhysicalProgress(0.5)

    expect(item.getTrend()).toBe(60)
  })
})

export const hierarchicalItemFixture: HierarchicalItem = new HierarchicalItem({
  eap: "01",
  paid: 70,
  progress: 0.5,
})
  