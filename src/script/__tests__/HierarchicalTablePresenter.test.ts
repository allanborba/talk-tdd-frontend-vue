import { describe, test, expect } from "vitest"
import HierarchicalTablePresenter from "../HierarchicalTablePresenter"
import { hierarchicalItemsInputFixture } from "./fixtures"

describe("HierarchicalTablePresenter", () => {
  test("when initialize, bring all first level items", () => {
    const presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture)

    expect(presenter.getItems().length).toEqual(2)
  })

  test("present all items properties", () => {
    const presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture)
    const item = presenter.getItems()[0]

    expect(item.presentErp()).toEqual("01")
    expect(item.presentDescription()).toEqual("Item 01")
    expect(item.presentBudget()).toEqual("R$ 100,00")
    expect(item.presentPhysicalProgress()).toEqual("50,0%")
    expect(item.presentPaid()).toEqual("R$ 70,00")
    expect(item.presentTrend()).toEqual("R$ 140,00")
    expect(item.presentDeviation()).toEqual("R$ 40,00")
  })

  test("when trend is greater than budget, show deviation in red", () => {
    const presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture)
    const item = presenter.getItems()[0]

    expect(item.getDeviationColor()).toContain("red")
  })

  test("when trend is less than budget, show deviation in green", () => {
    hierarchicalItemsInputFixture[0].paid = 30
    const presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture)
    const item = presenter.getItems()[0]

    expect(item.getDeviationColor()).toContain("green")
  })

  test("when open item, show all subitems of this item", () => {
    const presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture)
    const item = presenter.getItems()[0]

    presenter.toggleItem(item)

    expect(presenter.getItems().length).toEqual(4)
  })
})