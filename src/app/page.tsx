"use client";

import { useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { PATTERNS } from "@/data/patterns";
import { COMPANIES } from "@/data/companies";
import { DESIGN_SYSTEMS } from "@/data/design-systems";
import { PatternExplorer } from "@/components/PatternExplorer";
import { CompanyShowcase } from "@/components/CompanyShowcase";
import { DesignSystemsView } from "@/components/DesignSystemsView";
import { AuditTool } from "@/components/AuditTool";

const TABS = [
  { id: "patterns", label: "Pattern Library" },
  { id: "companies", label: "Companies" },
  { id: "systems", label: "Design Systems" },
  { id: "audit", label: "Audit Tool" },
];

export default function Home() {
  const [tab, setTab] = useState("patterns");
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const [selectedApproach, setSelectedApproach] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            U
          </div>
          <span className="text-lg font-bold text-gray-900">UI/UX Analyst</span>
        </div>
        <nav className="flex gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto p-6">
        {tab === "patterns" && (
          <PatternExplorer
            patterns={PATTERNS}
            categories={CATEGORIES}
            companies={COMPANIES}
            designSystems={DESIGN_SYSTEMS}
            selectedPattern={selectedPattern}
            setSelectedPattern={setSelectedPattern}
            filterCat={filterCat}
            setFilterCat={setFilterCat}
            searchText={searchText}
            setSearchText={setSearchText}
            selectedApproach={selectedApproach}
            setSelectedApproach={setSelectedApproach}
          />
        )}
        {tab === "companies" && (
          <CompanyShowcase
            companies={COMPANIES}
            patterns={PATTERNS}
            categories={CATEGORIES}
          />
        )}
        {tab === "systems" && (
          <DesignSystemsView
            designSystems={DESIGN_SYSTEMS}
            patterns={PATTERNS}
          />
        )}
        {tab === "audit" && (
          <AuditTool
            patterns={PATTERNS}
            categories={CATEGORIES}
          />
        )}
      </main>
    </div>
  );
}
