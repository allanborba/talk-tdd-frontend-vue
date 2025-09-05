import { describe, test, expect, beforeEach } from "vitest"
import HierarchicalTablePresenter from "../HierarchicalTablePresenter"
import { hierarchicalItemsInputFixture } from "./fixtures"
import Notifier from "../Notifier"

let presenter: HierarchicalTablePresenter
let version: number
let notifier: Notifier

describe("HierarchicalTablePresenter", () => {
  beforeEach(() => {
    notifier = new Notifier()
    presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture, notifier)
    version = 0

    notifier.subscribe(() => version++)
  })

  test("when initialize, bring all first level items", () => {
    expect(presenter.getItems().length).toEqual(2)
  })

  test("present all items properties", () => {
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
    const item = presenter.getItems()[0]

    expect(item.getDeviationColor()).toContain("red")
  })

  test("when trend is less than budget, show deviation in green", () => {
    hierarchicalItemsInputFixture[0].paid = 30
    presenter = new HierarchicalTablePresenter(hierarchicalItemsInputFixture, notifier)
    
    const item = presenter.getItems()[0]

    expect(item.getDeviationColor()).toContain("green")
  })

  test("when open item, show all subitems of this item", () => {
    const item = presenter.getItems()[0]

    presenter.toggleItem(item)

    expect(presenter.getItems().length).toEqual(4)
    expect(version).toEqual(1)
  })

  test("when item is last level, show all text in bold", () => {
    const nonLastLevelIem = presenter.getItems()[0]
    const lastLevelIem = presenter.getItems()[1]

    expect(presenter.itemCss(nonLastLevelIem)).toBe("expandable-row")
    expect(presenter.itemCss(lastLevelIem)).toBe("bold-row")

  })
})