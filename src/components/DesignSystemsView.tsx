"use client";

import { DesignSystem } from "@/data/design-systems";
import { Pattern } from "@/data/patterns";

interface Props {
  designSystems: DesignSystem[];
  patterns: Pattern[];
}

export function DesignSystemsView({ designSystems, patterns }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Design Systems</h2>
      <p className="text-gray-500 mb-5 text-sm">
        Open-source design systems to reference for your implementations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {designSystems.map((ds) => {
          const usedIn = patterns.filter((p) =>
            p.approaches.some((a) => a.designSystems.includes(ds.id))
          );

          return (
            <div key={ds.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: ds.color }}
                >
                  {ds.name[0]}
                </div>
                <div>
                  <h3 className="text-base font-semibold">{ds.name}</h3>
                  <p className="text-xs text-gray-500">by {ds.company}</p>
                </div>
              </div>
              <a
                href={ds.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm no-underline"
                style={{ color: ds.color }}
              >
                {ds.url} →
              </a>
              <div className="mt-3 text-xs text-gray-500">
                Referenced in {usedIn.length} patterns
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
