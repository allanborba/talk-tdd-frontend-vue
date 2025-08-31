import HierarchicalItem, { type HierarchicalItemInput } from "../HierarchicalItem"

export const defaultHierarchicalItemInput: HierarchicalItemInput = {
  eap: "01",
  description: "Item 01",
  paid: 70,
  progress: 0.5,
  budget: 100,
}

export const hierarchicalItemFixture: HierarchicalItem = new HierarchicalItem(defaultHierarchicalItemInput)
 
export const hierarchicalItemsInputFixture = [
  { ...defaultHierarchicalItemInput, eap: "01"}, 
  { ...defaultHierarchicalItemInput, eap: "01.01"}, 
  { ...defaultHierarchicalItemInput, eap: "01.02"}, 
  { ...defaultHierarchicalItemInput, eap: "01.02.01"}, 
  { ...defaultHierarchicalItemInput, eap: "01.02.02"}, 
  { ...defaultHierarchicalItemInput, eap: "02"}, 
]

export const hierarchicalItemsFixture: HierarchicalItem[] = hierarchicalItemsInputFixture.map(item => new HierarchicalItem(item))
  
