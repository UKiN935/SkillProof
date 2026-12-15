import React from 'react';

export function ScoreIndicator({ score = 0, maxScore = 30, size = 'md', showPercentage = true }) {
  const percentage = Math.round((score / maxScore) * 100);

  let colorClass = 'text-[#55C99A]';
  let bgClass = 'bg-[#55C99A]/10 border-[#55C99A]/30';

  if (percentage < 60) {
    colorClass = 'text-[#F07883]';
    bgClass = 'bg-[#F07883]/10 border-[#F07883]/30';
  } else if (percentage < 80) {
    colorClass = 'text-[#E7B96A]';
    bgClass = 'bg-[#E7B96A]/10 border-[#E7B96A]/30';
  }

  if (size === 'lg') {
    return (
      <div className={`p-4 rounded-xl border ${bgClass} text-center`}>
        <div className="text-xs uppercase tracking-wider text-[#A3ADBD] font-medium">Evaluation Score</div>
        <div className="mt-1 flex items-baseline justify-center gap-1.5 font-mono">
          <span className={`text-4xl font-extrabold ${colorClass}`}>{score}</span>
          <span className="text-lg text-[#778397]">/{maxScore}</span>
        </div>
        {showPercentage && (
          <div className="mt-1 text-xs font-semibold text-[#A3ADBD]">
            {percentage}% Verified Performance
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono ${bgClass}`}>
      <span className={`font-bold text-sm ${colorClass}`}>{score}/{maxScore}</span>
      {showPercentage && (
        <span className="text-xs text-[#A3ADBD] font-medium border-l border-current/20 pl-2">
          {percentage}%
        </span>
      )}
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, label, color = 'blue', className = '' }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const colors = {
    blue: 'bg-[#6487FF]',
    green: 'bg-[#55C99A]',
    yellow: 'bg-[#E7B96A]',
    violet: 'bg-[#A78BFA]',
    red: 'bg-[#F07883]'
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs text-[#A3ADBD] mb-1.5 font-medium">
          <span>{label}</span>
          <span className="font-mono text-[#F3F5F9]">{pct}%</span>
        </div>
      )}
      <div className="w-full h-2 rounded-full bg-[#1C2330] overflow-hidden">
        <div
          className={`h-full transition-all duration-300 rounded-full ${colors[color] || colors.blue}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
