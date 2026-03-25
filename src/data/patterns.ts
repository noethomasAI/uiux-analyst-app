export interface Approach {
  name: string;
  description: string;
  companies: string[];
  designSystems: string[];
  pros: string[];
  cons: string[];
}

export interface Pattern {
  id: string;
  category: string;
  name: string;
  description: string;
  approaches: Approach[];
}

export const PATTERNS: Pattern[] = [
  // Architecture
  {
    id: "page-hierarchy",
    category: "architecture",
    name: "Page Hierarchy & Site Structure",
    description: "How pages are organized: flat navigation, deep nesting, or hub-and-spoke models.",
    approaches: [
      {
        name: "Flat Navigation",
        description: "All top-level pages accessible from a single nav bar. Best for apps with fewer than 8 main sections.",
        companies: ["vercel", "linear"],
        designSystems: ["shadcn", "radix"],
        pros: ["Fast access to any section", "Simple mental model", "Works well with keyboard shortcuts"],
        cons: ["Doesn't scale past 8-10 sections", "No grouping of related pages"],
      },
      {
        name: "Deep Nested Hierarchy",
        description: "Multi-level sidebar with expandable groups. Suited for complex tools with many subsections.",
        companies: ["github", "shopify"],
        designSystems: ["ant", "carbon"],
        pros: ["Scales to hundreds of pages", "Clear parent-child relationships", "Progressive disclosure"],
        cons: ["Can feel overwhelming", "Deep items hard to discover", "Requires breadcrumbs"],
      },
      {
        name: "Hub-and-Spoke",
        description: "Central dashboard linking to self-contained feature areas. Each spoke has its own sub-navigation.",
        companies: ["shopify", "notion"],
        designSystems: ["material", "chakra"],
        pros: ["Each section is self-contained", "Dashboard gives overview", "Easy to add new spokes"],
        cons: ["Cross-spoke navigation is slow", "Dashboard can become cluttered", "Harder to share URLs deep within spokes"],
      },
    ],
  },
  {
    id: "layout-nesting",
    category: "architecture",
    name: "Layout Nesting & Shell Patterns",
    description: "How layout shells wrap content: app shell with sidebar, nested groups, modal overlays.",
    approaches: [
      {
        name: "App Shell + Content Area",
        description: "Fixed sidebar/header shell with a scrollable content area. The standard SaaS pattern.",
        companies: ["linear", "github"],
        designSystems: ["ant", "carbon"],
        pros: ["Persistent navigation always visible", "Content scrolls independently", "Predictable layout"],
        cons: ["Less screen real estate for content", "Sidebar can feel heavy on mobile"],
      },
      {
        name: "Nested Layout Groups",
        description: "Parent layouts wrap child layouts. E.g., settings page has its own sidebar within the main app shell.",
        companies: ["notion", "figma"],
        designSystems: ["shadcn", "radix"],
        pros: ["Context-specific navigation", "Each section has its own layout", "Clean separation of concerns"],
        cons: ["Complex routing setup", "Can feel disorienting if overused"],
      },
      {
        name: "Modal Overlay Pattern",
        description: "Detail views open as overlays on top of the current page, preserving the list/context behind.",
        companies: ["airbnb", "linear"],
        designSystems: ["material", "chakra"],
        pros: ["Context is preserved", "Quick open/close", "Feels lightweight"],
        cons: ["Limited space for complex content", "Back button behavior can be confusing", "Not shareable via URL by default"],
      },
    ],
  },
  // Page Flows
  {
    id: "user-journeys",
    category: "pageflow",
    name: "Core User Journey Patterns",
    description: "Common multi-page flows: browse-filter-select-act, dashboard drilldown, create wizards.",
    approaches: [
      {
        name: "Browse > Filter > Select > Act",
        description: "The standard e-commerce/marketplace flow. Users narrow down options, then take action on a selection.",
        companies: ["airbnb", "shopify"],
        designSystems: ["material", "ant"],
        pros: ["Natural discovery flow", "Users feel in control", "Works for any catalog"],
        cons: ["Requires good filter UX", "Empty states need handling", "Can be slow for power users"],
      },
      {
        name: "Dashboard > Drilldown",
        description: "Start with summary metrics, click to explore details. Common in analytics and admin panels.",
        companies: ["stripe", "vercel"],
        designSystems: ["ant", "carbon"],
        pros: ["Overview first", "Progressive detail", "Good for monitoring"],
        cons: ["Dashboard can get overloaded", "Deep drilldowns lose context", "Needs breadcrumbs or back nav"],
      },
      {
        name: "Create > Configure > Review > Launch",
        description: "Multi-step wizard for creating complex resources. Guides users through configuration with a final confirmation.",
        companies: ["vercel", "shopify"],
        designSystems: ["material", "shadcn"],
        pros: ["Reduces cognitive load", "Clear progress indication", "Prevents errors with review step"],
        cons: ["Can feel slow for simple items", "Hard to support non-linear editing", "Step dependencies add complexity"],
      },
    ],
  },
  {
    id: "page-connections",
    category: "pageflow",
    name: "Page Connection Patterns",
    description: "How pages link to each other: cross-linking, contextual actions, global navigation with recents.",
    approaches: [
      {
        name: "Cross-Linking with Previews",
        description: "Links between related items show hover previews. Common in wikis, docs, and project management tools.",
        companies: ["notion", "github"],
        designSystems: ["radix", "shadcn"],
        pros: ["Fast context without navigation", "Encourages exploration", "Reduces tab switching"],
        cons: ["Preview content needs curation", "Can be distracting", "Performance cost of prefetching"],
      },
      {
        name: "Contextual Quick Actions",
        description: "Actions relevant to the current context appear inline without navigating away.",
        companies: ["linear", "figma"],
        designSystems: ["shadcn", "radix"],
        pros: ["Fewer page transitions", "Actions are discoverable", "Feels fast and responsive"],
        cons: ["Can clutter the interface", "Needs clear visual hierarchy", "Mobile adaptation is harder"],
      },
      {
        name: "Global Command + Recents",
        description: "A command palette (Cmd+K) combined with recent items and favorites for fast navigation anywhere.",
        companies: ["linear", "vercel"],
        designSystems: ["shadcn", "radix"],
        pros: ["Keyboard-first power users love it", "Scales to any app size", "Search + navigation in one"],
        cons: ["Discoverability for new users", "Needs good search/ranking", "Must maintain recent/favorites state"],
      },
    ],
  },
  // Data Flow
  {
    id: "state-patterns",
    category: "dataflow",
    name: "Data & State Patterns",
    description: "How data moves through your app: server state, global stores, URL-driven state.",
    approaches: [
      {
        name: "Server State with Cache",
        description: "Data fetched from API is cached and invalidated on mutations. React Query / SWR pattern.",
        companies: ["vercel", "stripe"],
        designSystems: ["shadcn", "radix"],
        pros: ["Automatic cache invalidation", "Optimistic updates built-in", "Reduces redundant fetches"],
        cons: ["Cache consistency is tricky", "Stale data can confuse users", "Learning curve for cache keys"],
      },
      {
        name: "Global Client Store",
        description: "A single source of truth for client state using Redux, Zustand, or Context.",
        companies: ["notion", "figma"],
        designSystems: ["material", "carbon"],
        pros: ["Predictable state updates", "DevTools for debugging", "Cross-component communication"],
        cons: ["Boilerplate in Redux", "Over-rendering if not careful", "Mixing server and client state"],
      },
      {
        name: "URL as State",
        description: "Filters, tabs, pagination, and view modes stored in URL parameters. Shareable and bookmarkable.",
        companies: ["airbnb", "github"],
        designSystems: ["ant", "material"],
        pros: ["Shareable links capture full state", "Browser back/forward works", "SSR-friendly"],
        cons: ["URL length limits", "Complex serialization for nested state", "Sync between URL and UI state"],
      },
    ],
  },
  {
    id: "cross-page-data",
    category: "dataflow",
    name: "Cross-Page Communication",
    description: "How data updates propagate between pages: optimistic updates, event buses, navigation-triggered refetch.",
    approaches: [
      {
        name: "Optimistic Updates",
        description: "UI updates immediately before server confirms. Rolls back on failure. Makes the app feel instant.",
        companies: ["linear", "notion"],
        designSystems: ["shadcn", "radix"],
        pros: ["Instant-feeling UI", "Better perceived performance", "Works offline with queue"],
        cons: ["Rollback UX is hard", "Complex conflict resolution", "Must handle race conditions"],
      },
      {
        name: "Event Bus / PubSub",
        description: "Components publish and subscribe to events. Decoupled communication between unrelated parts of the app.",
        companies: ["figma", "notion"],
        designSystems: ["carbon", "chakra"],
        pros: ["Fully decoupled", "Easy to add new listeners", "Works across micro-frontends"],
        cons: ["Hard to debug event chains", "No guaranteed ordering", "Memory leaks if not cleaned up"],
      },
      {
        name: "Navigation-Triggered Refetch",
        description: "When navigating to a page, always refetch its data. Simple but effective for freshness.",
        companies: ["github", "stripe"],
        designSystems: ["ant", "material"],
        pros: ["Always fresh data", "Simple mental model", "No cache invalidation bugs"],
        cons: ["Loading spinners on every navigation", "Wasted bandwidth", "Slower perceived performance"],
      },
    ],
  },
  // Navigation
  {
    id: "nav-patterns",
    category: "navigation",
    name: "Navigation Patterns",
    description: "Sidebar, top nav, breadcrumbs, and tab navigation patterns used by top companies.",
    approaches: [
      {
        name: "Collapsible Sidebar",
        description: "A sidebar that can collapse to icons only, giving more room to content. Standard for B2B SaaS.",
        companies: ["linear", "notion"],
        designSystems: ["ant", "carbon"],
        pros: ["Scales well with many items", "Collapsible saves space", "Supports grouping and nesting"],
        cons: ["Takes horizontal space", "Mobile adaptation needed", "Can become a junk drawer"],
      },
      {
        name: "Top Navigation Bar",
        description: "Horizontal navigation at the top. Clean and minimal for apps with fewer sections.",
        companies: ["stripe", "vercel"],
        designSystems: ["material", "shadcn"],
        pros: ["Clean and minimal", "Full content width", "Familiar pattern"],
        cons: ["Limited items before overflow", "No nested navigation", "Dropdowns feel disconnected"],
      },
      {
        name: "Tab Navigation",
        description: "Content sections organized as tabs. Good for related views of the same data.",
        companies: ["github", "stripe"],
        designSystems: ["radix", "chakra"],
        pros: ["Clear view switching", "Content stays in context", "Keyboard accessible"],
        cons: ["Limited to ~7 tabs", "Not good for unrelated content", "Scroll needed for many tabs"],
      },
    ],
  },
  // Filters
  {
    id: "filter-patterns",
    category: "filters",
    name: "Filter & Search Patterns",
    description: "How to let users find and narrow down content: facets, chips, full-text search.",
    approaches: [
      {
        name: "Faceted Filters Sidebar",
        description: "A left sidebar with checkbox groups for each filterable dimension. Standard for e-commerce.",
        companies: ["airbnb", "shopify"],
        designSystems: ["ant", "material"],
        pros: ["All filters visible", "Supports many dimensions", "Users can combine freely"],
        cons: ["Takes sidebar space", "Long lists need scroll", "Mobile requires drawer"],
      },
      {
        name: "Filter Chips / Pills",
        description: "Horizontal row of toggleable chips above content. Active filters shown as removable pills.",
        companies: ["airbnb", "linear"],
        designSystems: ["material", "chakra"],
        pros: ["Compact and inline", "Active filters clearly visible", "Easy to add/remove"],
        cons: ["Limited space for many options", "Overflow needs handling", "Not great for ranges"],
      },
      {
        name: "Command Palette Search",
        description: "A Cmd+K style search that filters everything: pages, actions, items, settings.",
        companies: ["linear", "vercel"],
        designSystems: ["shadcn", "radix"],
        pros: ["Universal search", "Keyboard-first", "Scales to any content"],
        cons: ["Needs good ranking algorithm", "Not discoverable for mouse users", "Complex to implement well"],
      },
    ],
  },
  // Tables
  {
    id: "table-patterns",
    category: "tables",
    name: "Table & Data Display Patterns",
    description: "Data tables, list views, and data grid patterns for displaying structured data.",
    approaches: [
      {
        name: "Data Table with Actions",
        description: "Sortable, filterable table with row actions. The workhorse of admin UIs.",
        companies: ["stripe", "github"],
        designSystems: ["ant", "shadcn"],
        pros: ["Dense information display", "Sortable and filterable", "Bulk actions supported"],
        cons: ["Mobile-unfriendly", "Complex implementation", "Performance with many rows"],
      },
      {
        name: "Card Grid View",
        description: "Data displayed as cards in a grid. Good for visual content like images, projects, or people.",
        companies: ["airbnb", "notion"],
        designSystems: ["material", "chakra"],
        pros: ["Visual and scannable", "Responsive by nature", "Good for mixed content"],
        cons: ["Lower information density", "Inconsistent card heights", "More vertical scrolling"],
      },
      {
        name: "Infinite Scroll List",
        description: "Items load as user scrolls. No pagination controls needed. Common in feeds and timelines.",
        companies: ["github", "linear"],
        designSystems: ["radix", "shadcn"],
        pros: ["Seamless browsing", "No pagination clicks", "Natural for feeds"],
        cons: ["Hard to reach footer", "Scroll position loss on back", "Memory grows unbounded"],
      },
    ],
  },
  // Forms
  {
    id: "form-patterns",
    category: "forms",
    name: "Form & Input Patterns",
    description: "Form layouts, validation, and input patterns used in modern applications.",
    approaches: [
      {
        name: "Inline Validation Form",
        description: "Fields validate as user types or on blur. Errors appear next to the field immediately.",
        companies: ["stripe", "shopify"],
        designSystems: ["material", "ant"],
        pros: ["Immediate feedback", "Errors are contextual", "Reduces form abandonment"],
        cons: ["Can feel aggressive", "Complex validation logic", "Async validation needs debounce"],
      },
      {
        name: "Multi-Step Wizard",
        description: "Long forms broken into steps with a progress indicator.",
        companies: ["shopify", "vercel"],
        designSystems: ["shadcn", "material"],
        pros: ["Reduces cognitive load", "Clear progress", "Can save partial progress"],
        cons: ["Back navigation complexity", "Validation across steps", "Users want to skip ahead"],
      },
      {
        name: "Auto-Save Inline Edit",
        description: "Click to edit any field inline, changes save automatically. No explicit save button.",
        companies: ["notion", "linear"],
        designSystems: ["radix", "shadcn"],
        pros: ["Feels fast and modern", "No save button needed", "Natural for power users"],
        cons: ["Accidental edits possible", "Undo is essential", "Conflict resolution needed"],
      },
    ],
  },
  // Layout
  {
    id: "layout-patterns",
    category: "layout",
    name: "Page Layout Patterns",
    description: "How content is arranged within a page: split views, master-detail, responsive grids.",
    approaches: [
      {
        name: "Master-Detail Split",
        description: "List on the left, detail on the right. Clicking an item shows its details without page navigation.",
        companies: ["linear", "github"],
        designSystems: ["ant", "carbon"],
        pros: ["Context preserved", "Fast switching between items", "Efficient for triage workflows"],
        cons: ["Both panels can feel cramped", "Mobile needs different approach", "Complex keyboard navigation"],
      },
      {
        name: "Single Column Centered",
        description: "Content centered in a max-width column. Clean and focused.",
        companies: ["stripe", "vercel"],
        designSystems: ["shadcn", "radix"],
        pros: ["Maximum readability", "Simple responsive behavior", "Focused attention"],
        cons: ["Wasted space on wide screens", "Not good for dense data", "Sidebar must overlay"],
      },
      {
        name: "Responsive Grid Dashboard",
        description: "A grid of widgets/cards that rearrange based on screen size.",
        companies: ["shopify", "figma"],
        designSystems: ["material", "chakra"],
        pros: ["Flexible content arrangement", "Naturally responsive", "Users can often customize"],
        cons: ["Complex layout calculations", "Widgets compete for attention", "Inconsistent card sizes"],
      },
    ],
  },
  // Onboarding
  {
    id: "onboarding-patterns",
    category: "onboarding",
    name: "Onboarding Patterns",
    description: "How to introduce users to your app: setup wizards, progressive disclosure, contextual tips.",
    approaches: [
      {
        name: "Setup Wizard",
        description: "A guided flow that runs on first login. Collects preferences and configures the app.",
        companies: ["notion", "shopify"],
        designSystems: ["material", "ant"],
        pros: ["Personalized experience", "Ensures critical setup", "Controlled first impression"],
        cons: ["Users want to skip", "Delays time-to-value", "Hard to update later"],
      },
      {
        name: "Progressive Disclosure",
        description: "Start with a simple interface, reveal features as users demonstrate readiness.",
        companies: ["linear", "figma"],
        designSystems: ["shadcn", "radix"],
        pros: ["Not overwhelming", "Natural learning curve", "Features feel earned"],
        cons: ["Power users frustrated", "Complex feature gating logic", "Hard to test all paths"],
      },
      {
        name: "Contextual Tooltips",
        description: "Small tooltips that appear when a user first encounters a feature.",
        companies: ["github", "stripe"],
        designSystems: ["radix", "chakra"],
        pros: ["Just-in-time learning", "Non-intrusive", "Easy to implement"],
        cons: ["Easy to dismiss and forget", "Can be annoying if overdone", "Hard to track completion"],
      },
    ],
  },
  // Cards
  {
    id: "card-patterns",
    category: "cards",
    name: "Card & List Patterns",
    description: "Card layouts, list items, and content display patterns.",
    approaches: [
      {
        name: "Action Card",
        description: "Card with a clear call-to-action button.",
        companies: ["shopify", "stripe"],
        designSystems: ["material", "shadcn"],
        pros: ["Clear next action", "Self-contained unit", "Good for onboarding tasks"],
        cons: ["Takes more space", "Multiple CTAs confuse", "Consistent sizing is hard"],
      },
      {
        name: "Preview Card with Thumbnail",
        description: "Card showing a thumbnail image, title, and metadata.",
        companies: ["airbnb", "notion"],
        designSystems: ["material", "chakra"],
        pros: ["Visual and engaging", "Scannable grid", "Works for diverse content"],
        cons: ["Needs quality images", "Aspect ratio issues", "Loading performance"],
      },
      {
        name: "Compact List Item",
        description: "Dense list with one item per row. Icon, title, metadata, and actions in a single line.",
        companies: ["linear", "github"],
        designSystems: ["ant", "carbon"],
        pros: ["Maximum density", "Easy to scan", "Supports bulk selection"],
        cons: ["Less visual appeal", "Metadata can be cramped", "Needs clear hover states"],
      },
    ],
  },
  // Feedback
  {
    id: "feedback-patterns",
    category: "feedback",
    name: "Feedback & State Patterns",
    description: "Loading states, error handling, empty states, and user notifications.",
    approaches: [
      {
        name: "Skeleton Loading",
        description: "Gray placeholder shapes that match the content layout while data loads.",
        companies: ["linear", "notion"],
        designSystems: ["shadcn", "ant"],
        pros: ["Perceived performance", "No layout shift", "Professional feel"],
        cons: ["Must match real layout", "Maintenance overhead", "Can flash if data is fast"],
      },
      {
        name: "Toast Notifications",
        description: "Small temporary messages that slide in from a corner.",
        companies: ["vercel", "stripe"],
        designSystems: ["shadcn", "radix"],
        pros: ["Non-blocking", "Auto-dismiss", "Stackable"],
        cons: ["Easy to miss", "Not for critical errors", "Accessible implementation is complex"],
      },
      {
        name: "Empty State with Action",
        description: "When a list has no content, show an illustration, explanation, and action to get started.",
        companies: ["notion", "shopify"],
        designSystems: ["material", "chakra"],
        pros: ["Guides the user", "Reduces confusion", "Opportunity for delight"],
        cons: ["Needs custom illustrations", "Must update with the feature", "Can feel patronizing"],
      },
    ],
  },
];
