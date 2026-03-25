export interface DesignSystem {
  id: string;
  name: string;
  company: string;
  url: string;
  color: string;
}

export const DESIGN_SYSTEMS: DesignSystem[] = [
  { id: "material", name: "Material Design", company: "Google", url: "https://m3.material.io", color: "#1976D2" },
  { id: "ant", name: "Ant Design", company: "Alibaba", url: "https://ant.design", color: "#1890FF" },
  { id: "shadcn", name: "shadcn/ui", company: "Community", url: "https://ui.shadcn.com", color: "#000000" },
  { id: "radix", name: "Radix UI", company: "WorkOS", url: "https://radix-ui.com", color: "#AB4ABA" },
  { id: "carbon", name: "Carbon", company: "IBM", url: "https://carbondesignsystem.com", color: "#161616" },
  { id: "chakra", name: "Chakra UI", company: "Community", url: "https://chakra-ui.com", color: "#319795" },
];
