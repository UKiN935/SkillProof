import React from 'react';

export const RUBRIC_CRITERIA_INFO = {
  codeQuality: {
    title: "1. Code Quality & Modularity",
    desc: "Evaluates idiomatic language practices, architectural modularity, maintainability, formatting, and unit/integration testing rigor."
  },
  technicalUnderstanding: {
    title: "2. Technical Understanding & Depth",
    desc: "Assesses mastery of runtime mechanics, algorithmic complexity, concurrency, network protocols, or framework internals."
  },
  problemSolving: {
    title: "3. Problem-Solving & Architecture",
    desc: "Analyzes thoughtful design decisions, trade-off evaluations, resilience against edge cases, and architectural clarity."
  },
  projectFunctionality: {
    title: "4. Project Functionality & Usability",
    desc: "Validates completeness of feature requirements, interface responsiveness, zero-breakage UX, and operational stability."
  },
  evidenceQuality: {
    title: "5. Evidence Quality & Reproducibility",
    desc: "Scrutinizes verifiable artifacts, reproducible benchmarks, test logs, live demos, and documentation veracity."
  },
  communication: {
    title: "6. Communication & Explanation",
    desc: "Measures precision in technical answers, rationale clarity in pull requests/RFCs, and constructive response to reviewer feedback."
  }
};

export function RubricRow({
  criterionKey,
  score = 0,
  onChange,
  readOnly = false,
  comment = "",
  onCommentChange
}) {
  const info = RUBRIC_CRITERIA_INFO[criterionKey] || {
    title: criterionKey,
    desc: "Assessment criteria evaluation"
  };

  return (
    <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-colors text-left space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-[#F3F5F9]">{info.title}</h4>
          <p className="text-xs text-[#778397] mt-0.5 max-w-xl">{info.desc}</p>
        </div>

        {/* Score selector: 0 to 5 buttons */}
        <div className="flex items-center gap-1.5 self-start sm:self-center">
          <span className="text-xs font-mono text-[#778397] mr-1">Score:</span>
          {[0, 1, 2, 3, 4, 5].map((val) => {
            const isSelected = score === val;
            return (
              <button
                key={val}
                type="button"
                disabled={readOnly}
                onClick={() => onChange?.(val)}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                  isSelected
                    ? 'bg-[#6487FF] text-white shadow-md shadow-[#6487FF]/30 scale-105'
                    : readOnly
                    ? 'bg-[#171C26] text-[#778397] cursor-default'
                    : 'bg-[#171C26] text-[#A3ADBD] hover:bg-[#1C2330] hover:text-[#F3F5F9] border border-[#252C39]'
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>
      </div>

      {onCommentChange && !readOnly && (
        <input
          type="text"
          value={comment}
          onChange={(e) => onCommentChange(e.target.value)}
          placeholder="Optional notes or evidence references for this criterion..."
          className="w-full bg-[#0D1017] border border-[#252C39] rounded-lg px-3 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] focus:outline-none focus:border-[#6487FF]"
        />
      )}
    </div>
  );
}
