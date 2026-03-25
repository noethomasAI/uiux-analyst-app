"use client";

import { Pattern, Approach } from "@/data/patterns";
import { Category } from "@/data/categories";
import { Company } from "@/data/companies";
import { DesignSystem } from "@/data/design-systems";
import { PatternDetail } from "./PatternDetail";

function dlFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function makeGenericPrompt(pattern: Pattern, approach: Approach): string {
  const lines = [
    "# UI/UX Pattern Implementation Request",
    "",
    `## Pattern: ${pattern.name}`,
    `## Approach: ${approach.name}`,
    "",
    "## Description",
    approach.description,
    "",
    "## Companies Using This Pattern",
    approach.companies.join(", "),
    "",
    "## Design Systems Reference",
    approach.designSystems.join(", "),
    "",
    "## Requirements",
    "- Implement using React with TypeScript",
    "- Use Tailwind CSS for styling",
    "- Make it fully responsive (mobile, tablet, desktop)",
    "- Include proper accessibility (ARIA labels, keyboard nav)",
    "- Add smooth transitions and hover states",
    "",
    "## Advantages to preserve",
    ...approach.pros.map((p) => `- ${p}`),
    "",
    "## Pitfalls to avoid",
    ...approach.cons.map((c) => `- ${c}`),
  ];
  return lines.join("\n");
}

export { dlFile };

interface PatternCardProps {
  pattern: Pattern;
  categories: Category[];
  onClick: () => void;
}

function PatternCard({ pattern, categories, onClick }: PatternCardProps) {
  const cat = categories.find((c) => c.id === pattern.category);
  const color = cat?.color || "#6b7280";

  return (
    <div
      onClick={onClick}
      className="p-5 bg-white rounded-xl border border-gray-200 cursor-pointer transition-all hover:shadow-lg"
      style={{ borderColor: undefined }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {cat?.label}
        </span>
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-1.5">{pattern.name}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{pattern.description}</p>
      <div className="mt-3 text-xs text-gray-400">{pattern.approaches.length} approaches</div>
    </div>
  );
}

interface Props {
  patterns: Pattern[];
  categories: Category[];
  companies: Company[];
  designSystems: DesignSystem[];
  selectedPattern: string | null;
  setSelectedPattern: (id: string | null) => void;
  filterCat: string | null;
  setFilterCat: (id: string | null) => void;
  searchText: string;
  setSearchText: (text: string) => void;
  selectedApproach: number;
  setSelectedApproach: (index: number) => void;
}

export function PatternExplorer({
  patterns,
  categories,
  companies,
  designSystems,
  selectedPattern,
  setSelectedPattern,
  filterCat,
  setFilterCat,
  searchText,
  setSearchText,
  selectedApproach,
  setSelectedApproach,
}: Props) {
  const filtered = patterns.filter((p) => {
    if (filterCat && p.category !== filterCat) return false;
    if (searchText) {
      const lower = searchText.toLowerCase();
      return (
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower)
      );
    }
    return true;
  });

  if (selectedPattern) {
    const pattern = patterns.find((p) => p.id === selectedPattern);
    if (pattern) {
      return (
        <PatternDetail
          pattern={pattern}
          categories={categories}
          companies={companies}
          designSystems={designSystems}
          onBack={() => {
            setSelectedPattern(null);
            setSelectedApproach(0);
          }}
          selectedApproach={selectedApproach}
          setSelectedApproach={setSelectedApproach}
        />
      );
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Pattern Library</h2>
      <p className="text-gray-500 mb-5 text-sm">
        Explore UI/UX patterns from top companies. Download code or AI prompts for any pattern.
      </p>

      <input
        type="text"
        placeholder="Search patterns..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full max-w-md px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm mb-4 outline-none focus:border-blue-500"
      />

      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFilterCat(null)}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium ${
            !filterCat ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCat(filterCat === cat.id ? null : cat.id)}
            className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors"
            style={{
              backgroundColor: filterCat === cat.id ? cat.color : "#f3f4f6",
              color: filterCat === cat.id ? "#fff" : "#4b5563",
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((pattern) => (
          <PatternCard
            key={pattern.id}
            pattern={pattern}
            categories={categories}
            onClick={() => {
              setSelectedPattern(pattern.id);
              setSelectedApproach(0);
            }}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No patterns found</p>
          <p className="text-sm mt-1">Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
