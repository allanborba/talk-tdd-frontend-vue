import { describe, test, expect } from "vitest"
import HierarchicalItem from "../HierarchicalItem"

describe("HierarchicalItem", () => {
  test("nothing", () => {
    expect(true).toBe(true)
  })

  test("when initialize item, show EAP code", () => {
    const item: HierarchicalItem = new HierarchicalItem("01")
   
    expect(item.getEap()).toBe("01")
  })
})