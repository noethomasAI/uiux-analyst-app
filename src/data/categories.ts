export interface Category {
  id: string;
  label: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: "architecture", label: "Architecture", color: "#7C3AED" },
  { id: "pageflow", label: "Page Flows", color: "#2563EB" },
  { id: "dataflow", label: "Data Flow", color: "#059669" },
  { id: "navigation", label: "Navigation", color: "#3B82F6" },
  { id: "filters", label: "Filters & Search", color: "#8B5CF6" },
  { id: "tables", label: "Tables & Data", color: "#10B981" },
  { id: "forms", label: "Forms & Input", color: "#F59E0B" },
  { id: "layout", label: "Page Layout", color: "#EF4444" },
  { id: "onboarding", label: "Onboarding", color: "#EC4899" },
  { id: "cards", label: "Cards & Lists", color: "#06B6D4" },
  { id: "feedback", label: "Feedback & States", color: "#84CC16" },
];
