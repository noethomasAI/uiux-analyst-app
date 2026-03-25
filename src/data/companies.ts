export interface Company {
  id: string;
  name: string;
  sector: string;
  known: string;
}

export const COMPANIES: Company[] = [
  { id: "stripe", name: "Stripe", sector: "Fintech", known: "Clean data tables, elegant forms, minimal UI" },
  { id: "linear", name: "Linear", sector: "Project Mgmt", known: "Keyboard-first, dark mode, speed-focused" },
  { id: "notion", name: "Notion", sector: "Productivity", known: "Block-based, flexible layouts, slash commands" },
  { id: "airbnb", name: "Airbnb", sector: "Marketplace", known: "Visual search, map integration, filter chips" },
  { id: "figma", name: "Figma", sector: "Design Tool", known: "Collaborative, contextual toolbars, nested panels" },
  { id: "vercel", name: "Vercel", sector: "Dev Tools", known: "Minimal, high-contrast, monospace aesthetic" },
  { id: "shopify", name: "Shopify", sector: "E-commerce", known: "Polaris design system, merchant-focused" },
  { id: "github", name: "GitHub", sector: "Dev Tools", known: "Information-dense, tab navigation, action menus" },
];
