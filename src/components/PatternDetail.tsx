"use client";

import { Pattern } from "@/data/patterns";
import { Category } from "@/data/categories";
import { Company } from "@/data/companies";
import { DesignSystem } from "@/data/design-systems";
import { dlFile, makeGenericPrompt } from "./PatternExplorer";

interface Props {
  pattern: Pattern;
  categories: Category[];
  companies: Company[];
  designSystems: DesignSystem[];
  onBack: () => void;
  selectedApproach: number;
  setSelectedApproach: (index: number) => void;
}

export function PatternDetail({
  pattern,
  categories,
  companies,
  designSystems,
  onBack,
  selectedApproach,
  setSelectedApproach,
}: Props) {
  const cat = categories.find((c) => c.id === pattern.category);
  const color = cat?.color || "#6b7280";
  const approach = pattern.approaches[selectedApproach];

  function handleDownload() {
    const prompt = makeGenericPrompt(pattern, approach);
    const filename = `${pattern.id}-${approach.name.replace(/\s+/g, "-").toLowerCase()}-prompt.md`;
    dlFile(filename, prompt);
  }

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer text-sm text-gray-700 hover:bg-gray-50 mb-5"
      >
        ← Back to patterns
      </button>

      <div className="mb-6">
        <span
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {cat?.label}
        </span>
        <h1 className="text-2xl font-bold mt-2 text-gray-900">{pattern.name}</h1>
        <p className="text-gray-500 mt-1">{pattern.description}</p>
      </div>

      {/* Approach tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {pattern.approaches.map((a, i) => (
          <button
            key={i}
            onClick={() => setSelectedApproach(i)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              backgroundColor: i === selectedApproach ? color : "#f3f4f6",
              color: i === selectedApproach ? "#fff" : "#374151",
            }}
          >
            {a.name}
          </button>
        ))}
      </div>

      {/* Approach detail */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-700 leading-relaxed mb-5">{approach.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div>
            <h4 className="text-sm font-semibold text-green-600 mb-2">Advantages</h4>
            {approach.pros.map((p, i) => (
              <div key={i} className="text-sm text-gray-700 py-1 flex gap-1.5">
                <span className="text-green-600">✓</span> {p}
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-red-600 mb-2">Trade-offs</h4>
            {approach.cons.map((c, i) => (
              <div key={i} className="text-sm text-gray-700 py-1 flex gap-1.5">
                <span className="text-red-600">✕</span> {c}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mb-5 flex-wrap">
          <div>
            <h4 className="text-xs font-semibold text-gray-500 mb-1.5">Used by</h4>
            <div className="flex gap-1.5">
              {approach.companies.map((cid) => {
                const comp = companies.find((c) => c.id === cid);
                return comp ? (
                  <span key={cid} className="px-2.5 py-0.5 rounded-md bg-gray-100 text-xs font-medium">
                    {comp.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-gray-500 mb-1.5">Design systems</h4>
            <div className="flex gap-1.5">
              {approach.designSystems.map((dsid) => {
                const ds = designSystems.find((d) => d.id === dsid);
                return ds ? (
                  <span
                    key={dsid}
                    className="px-2.5 py-0.5 rounded-md text-xs font-medium"
                    style={{ backgroundColor: `${ds.color}15`, color: ds.color }}
                  >
                    {ds.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        </div>

        {/* Download */}
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={handleDownload}
            className="px-5 py-2.5 rounded-lg cursor-pointer border font-semibold text-sm flex items-center gap-2"
            style={{ borderColor: color, color, backgroundColor: "#fff" }}
          >
            ↓ Download AI Prompt
          </button>
        </div>
      </div>
    </div>
  );
}
