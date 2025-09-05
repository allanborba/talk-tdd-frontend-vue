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
  

export const complexHierarchicalItemsInputFixture = [
  // Root 1 and its descendants
  { ...defaultHierarchicalItemInput, eap: "01", description: "Project Alpha", budget: 150, paid: 300, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.01", description: "Planning Phase", budget: 150, paid: 120, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.01.01", description: "Requirements Gathering", budget: 50, paid: 45, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.01.02", description: "Stakeholder Meetings", budget: 30, paid: 25, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.01.03", description: "Resource Allocation", budget: 70, paid: 50, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02", description: "Development Phase", budget: 300, paid: 150, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.01", description: "Frontend Development", budget: 120, paid: 80, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.01.01", description: "UI Components", budget: 50, paid: 40, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.01.02", description: "User Flows", budget: 40, paid: 25, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.01.03", description: "Responsive Design", budget: 30, paid: 15, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.02", description: "Backend Development", budget: 150, paid: 60, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.02.01", description: "API Development", budget: 70, paid: 35, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.02.02", description: "Database Design", budget: 50, paid: 20, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.02.03", description: "Authentication System", budget: 30, paid: 5, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.02.03", description: "Integration", budget: 30, paid: 10, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.03", description: "Testing Phase", budget: 120, paid: 30, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.03.01", description: "Unit Testing", budget: 40, paid: 20, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.03.02", description: "Integration Testing", budget: 50, paid: 10, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.03.03", description: "User Acceptance Testing", budget: 30, paid: 0, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.04", description: "Deployment", budget: 80, paid: 0, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.04.01", description: "Staging Environment", budget: 30, paid: 0, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "01.04.02", description: "Production Environment", budget: 50, paid: 0, progress: 0.5 },
  
  // Root 2 and its descendants
  { ...defaultHierarchicalItemInput, eap: "02", description: "Project Beta" },
  { ...defaultHierarchicalItemInput, eap: "02.01", description: "Research Phase", budget: 200, paid: 180, progress: 0.9 },
  { ...defaultHierarchicalItemInput, eap: "02.01.01", description: "Market Analysis", budget: 80, paid: 75, progress: 0.95 },
  { ...defaultHierarchicalItemInput, eap: "02.01.02", description: "Competitor Research", budget: 60, paid: 55, progress: 0.9 },
  { ...defaultHierarchicalItemInput, eap: "02.01.03", description: "User Research", budget: 60, paid: 50, progress: 0.85 },
  { ...defaultHierarchicalItemInput, eap: "02.02", description: "Design Phase", budget: 250, paid: 200, progress: 0.8 },
  { ...defaultHierarchicalItemInput, eap: "02.02.01", description: "Wireframing", budget: 50, paid: 50, progress: 1.0 },
  { ...defaultHierarchicalItemInput, eap: "02.02.02", description: "UI Design", budget: 100, paid: 90, progress: 0.9 },
  { ...defaultHierarchicalItemInput, eap: "02.02.02.01", description: "Color Palette", budget: 20, paid: 20, progress: 1.0 },
  { ...defaultHierarchicalItemInput, eap: "02.02.02.02", description: "Typography", budget: 15, paid: 15, progress: 1.0 },
  { ...defaultHierarchicalItemInput, eap: "02.02.02.03", description: "Component Library", budget: 65, paid: 55, progress: 0.85 },
  { ...defaultHierarchicalItemInput, eap: "02.02.03", description: "Prototyping", budget: 100, paid: 60, progress: 0.6 },
  { ...defaultHierarchicalItemInput, eap: "02.02.03.01", description: "Low-fidelity Prototype", budget: 30, paid: 30, progress: 1.0 },
  { ...defaultHierarchicalItemInput, eap: "02.02.03.02", description: "High-fidelity Prototype", budget: 70, paid: 30, progress: 0.4 },
  { ...defaultHierarchicalItemInput, eap: "02.03", description: "Implementation Phase", budget: 350, paid: 140, progress: 0.4 },
  { ...defaultHierarchicalItemInput, eap: "02.03.01", description: "Frontend Implementation", budget: 150, paid: 75, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "02.03.01.01", description: "Landing Page", budget: 40, paid: 30, progress: 0.75 },
  { ...defaultHierarchicalItemInput, eap: "02.03.01.02", description: "Dashboard", budget: 60, paid: 30, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "02.03.01.03", description: "User Profile", budget: 50, paid: 15, progress: 0.3 },
  { ...defaultHierarchicalItemInput, eap: "02.03.02", description: "Backend Implementation", budget: 200, paid: 65, progress: 0.325 },
  { ...defaultHierarchicalItemInput, eap: "02.03.02.01", description: "API Endpoints", budget: 80, paid: 40, progress: 0.5 },
  { ...defaultHierarchicalItemInput, eap: "02.03.02.02", description: "Database Integration", budget: 70, paid: 25, progress: 0.35 },
  { ...defaultHierarchicalItemInput, eap: "02.03.02.03", description: "Third-party Services", budget: 50, paid: 0, progress: 0 },
  { ...defaultHierarchicalItemInput, eap: "02.04", description: "Quality Assurance", budget: 100, paid: 20, progress: 0.2 },
  { ...defaultHierarchicalItemInput, eap: "02.04.01", description: "Automated Testing", budget: 60, paid: 20, progress: 0.33 },
  { ...defaultHierarchicalItemInput, eap: "02.04.02", description: "Manual Testing", budget: 40, paid: 0, progress: 0 },
  { ...defaultHierarchicalItemInput, eap: "02.05", description: "Launch", budget: 50, paid: 0, progress: 0 },
]

export const complexHierarchicalItemsFixture: HierarchicalItem[] = complexHierarchicalItemsInputFixture.map(item => new HierarchicalItem(item))