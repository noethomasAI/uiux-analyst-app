"use client";

import { useState } from "react";
import { Company } from "@/data/companies";
import { Pattern } from "@/data/patterns";
import { Category } from "@/data/categories";

interface Props {
  companies: Company[];
  patterns: Pattern[];
  categories: Category[];
}

export function CompanyShowcase({ companies, patterns, categories }: Props) {
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Company Showcase</h2>
      <p className="text-gray-500 mb-5 text-sm">
        Learn from the best: see which patterns each company uses and why they work.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {companies.map((company) => {
          const isOpen = selectedCompany === company.id;
          const companyPatterns = patterns.filter((p) =>
            p.approaches.some((a) => a.companies.includes(company.id))
          );

          return (
            <div key={company.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div
                onClick={() => setSelectedCompany(isOpen ? null : company.id)}
                className="p-5 cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{company.name}</h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {company.sector}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{isOpen ? "▲" : "▼"}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">{company.known}</p>
              </div>
              {isOpen && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <h4 className="text-sm font-semibold text-gray-700 mt-3 mb-2">
                    Patterns used ({companyPatterns.length})
                  </h4>
                  {companyPatterns.map((p) => {
                    const matchingApproaches = p.approaches.filter((a) =>
                      a.companies.includes(company.id)
                    );
                    return (
                      <div key={p.id} className="mb-2">
                        <div className="text-sm font-medium text-gray-900">{p.name}</div>
                        {matchingApproaches.map((a, i) => (
                          <div key={i} className="text-xs text-gray-500 ml-3">
                            → {a.name}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
