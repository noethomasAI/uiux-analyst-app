"use client";

import { useState } from "react";
import { Pattern } from "@/data/patterns";
import { Category } from "@/data/categories";
import { dlFile } from "./PatternExplorer";

const QUESTIONS = [
  { id: "pages", q: "How many distinct pages/views does your app have?", options: ["1-5", "6-15", "16-30", "30+"] },
  { id: "nav", q: "What is your current navigation pattern?", options: ["Top nav bar", "Sidebar", "Tab bar (mobile)", "None / mixed"] },
  { id: "hierarchy", q: "How deep is your page nesting?", options: ["Flat (1 level)", "2 levels deep", "3+ levels deep", "Inconsistent"] },
  { id: "flow", q: "What is the primary user flow?", options: ["Browse & select", "Dashboard & drilldown", "Create wizard", "Mixed"] },
  { id: "data", q: "How do you manage data/state?", options: ["Server-side rendering", "React Query / SWR", "Redux / Zustand", "Prop drilling / Context"] },
  { id: "pain", q: "What is the biggest UI pain point?", options: ["Users get lost", "Too many clicks", "Slow perceived speed", "Inconsistent patterns"] },
];

interface Recommendation {
  pattern: string;
  approach: string;
  reason: string;
}

function getRecommendations(answers: Record<string, string>): Recommendation[] {
  const recs: Recommendation[] = [];

  if (answers.pages === "30+" || answers.pages === "16-30") {
    recs.push({ pattern: "page-hierarchy", approach: "Deep Nested Hierarchy", reason: "With many pages, a deep hierarchy with search will help users navigate." });
  }
  if (answers.pages === "1-5") {
    recs.push({ pattern: "page-hierarchy", approach: "Flat Navigation", reason: "Few pages work best with flat, always-visible navigation." });
  }
  if (answers.hierarchy === "Inconsistent") {
    recs.push({ pattern: "layout-nesting", approach: "App Shell + Content Area", reason: "A consistent app shell will bring structure to your layout." });
  }
  if (answers.flow === "Browse & select") {
    recs.push({ pattern: "user-journeys", approach: "Browse > Filter > Select > Act", reason: "Your primary flow maps perfectly to the standard browse-filter-select pattern." });
  }
  if (answers.flow === "Dashboard & drilldown") {
    recs.push({ pattern: "user-journeys", approach: "Dashboard > Drilldown", reason: "Use progressive disclosure from overview metrics to detailed views." });
  }
  if (answers.flow === "Create wizard") {
    recs.push({ pattern: "user-journeys", approach: "Create > Configure > Review > Launch", reason: "A multi-step wizard reduces cognitive load for creation flows." });
  }
  if (answers.data === "Prop drilling / Context") {
    recs.push({ pattern: "state-patterns", approach: "Server State with Cache", reason: "Consider React Query or SWR for server state to replace prop drilling." });
  }
  if (answers.pain === "Users get lost") {
    recs.push({ pattern: "page-connections", approach: "Global Command + Recents", reason: "A Cmd+K command palette helps users navigate large apps quickly." });
    recs.push({ pattern: "nav-patterns", approach: "Collapsible Sidebar", reason: "A persistent sidebar with search helps users orient themselves." });
  }
  if (answers.pain === "Too many clicks") {
    recs.push({ pattern: "page-connections", approach: "Contextual Quick Actions", reason: "Inline actions reduce the need to navigate away." });
    recs.push({ pattern: "cross-page-data", approach: "Optimistic Updates", reason: "Optimistic updates eliminate waiting and reduce perceived clicks." });
  }
  if (answers.pain === "Slow perceived speed") {
    recs.push({ pattern: "cross-page-data", approach: "Optimistic Updates", reason: "Make the UI respond instantly, confirm later." });
    recs.push({ pattern: "feedback-patterns", approach: "Skeleton Loading", reason: "Skeleton screens improve perceived loading performance." });
  }
  if (answers.pain === "Inconsistent patterns") {
    recs.push({ pattern: "layout-nesting", approach: "Nested Layout Groups", reason: "Layout groups enforce consistency within each section." });
  }

  if (recs.length === 0) {
    recs.push({ pattern: "nav-patterns", approach: "Collapsible Sidebar", reason: "A solid sidebar navigation is always a good starting point." });
    recs.push({ pattern: "state-patterns", approach: "Server State with Cache", reason: "Modern data fetching with caching improves reliability and performance." });
  }

  return recs;
}

interface Props {
  patterns: Pattern[];
  categories: Category[];
}

export function AuditTool({ patterns, categories }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  if (step < QUESTIONS.length) {
    const q = QUESTIONS[step];
    return (
      <div>
        <h2 className="text-2xl font-bold mb-1">UI/UX Audit</h2>
        <p className="text-gray-500 mb-6 text-sm">
          Answer a few questions about your app and get personalized pattern recommendations.
        </p>

        <div className="text-sm text-gray-500 mb-4">
          Question {step + 1} of {QUESTIONS.length}
        </div>
        <div className="bg-gray-100 rounded-full h-1.5 mb-6 overflow-hidden">
          <div
            className="h-1.5 rounded-full bg-blue-500 transition-all duration-300"
            style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <h3 className="text-lg font-semibold mb-4">{q.q}</h3>

        <div className="grid gap-2.5 max-w-md">
          {q.options.map((opt) => {
            const isSelected = answers[q.id] === opt;
            return (
              <button
                key={opt}
                onClick={() => {
                  setAnswers({ ...answers, [q.id]: opt });
                  setTimeout(() => setStep(Math.min(step + 1, QUESTIONS.length)), 200);
                }}
                className={`p-3 rounded-lg cursor-pointer text-left text-sm ${
                  isSelected
                    ? "border-2 border-blue-500 bg-blue-50"
                    : "border border-gray-300 bg-white hover:bg-gray-50"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="mt-4 px-4 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer text-sm hover:bg-gray-50"
          >
            ← Previous
          </button>
        )}
      </div>
    );
  }

  // Results
  const recs = getRecommendations(answers);
  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Audit Results</h2>
      <p className="text-gray-500 mb-6 text-sm">
        Based on your answers, here are personalized pattern recommendations.
      </p>

      <div className="grid gap-4 mb-6">
        {recs.map((rec, i) => {
          const pattern = patterns.find((p) => p.id === rec.pattern);
          const cat = pattern ? categories.find((c) => c.id === pattern.category) : null;
          const color = cat?.color || "#6b7280";

          return (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: `${color}15`, color }}
                >
                  {cat?.label}
                </span>
                <span className="text-sm font-semibold">
                  {pattern?.name || rec.pattern}
                </span>
              </div>
              <div className="text-base font-medium text-gray-900 mb-1">
                Recommended: {rec.approach}
              </div>
              <p className="text-sm text-gray-500">{rec.reason}</p>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => {
            const lines = ["# UI/UX Audit Results\n", "## Your Answers"];
            QUESTIONS.forEach((q) => {
              lines.push(`- ${q.q} **${answers[q.id] || "N/A"}**`);
            });
            lines.push("\n## Recommendations\n");
            recs.forEach((rec, i) => {
              lines.push(`${i + 1}. **${rec.approach}** (${rec.pattern})`);
              lines.push(`   ${rec.reason}\n`);
            });
            dlFile("ui-ux-audit-results.md", lines.join("\n"));
          }}
          className="px-5 py-2.5 rounded-lg bg-blue-500 text-white font-semibold text-sm cursor-pointer hover:bg-blue-600"
        >
          ↓ Download Audit Report
        </button>
        <button
          onClick={() => { setStep(0); setAnswers({}); }}
          className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-sm cursor-pointer hover:bg-gray-50"
        >
          Start Over
        </button>
      </div>
    </div>
  );
}
