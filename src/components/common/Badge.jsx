import React from 'react';

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = ''
}) {
  const variants = {
    default: "bg-[#171C26] text-[#A3ADBD] border border-[#252C39]",
    blue: "bg-[#6487FF]/10 text-[#6487FF] border border-[#6487FF]/25",
    violet: "bg-[#A78BFA]/10 text-[#A78BFA] border border-[#A78BFA]/25",
    cyan: "bg-[#64D8E8]/10 text-[#64D8E8] border border-[#64D8E8]/25",
    success: "bg-[#55C99A]/10 text-[#55C99A] border border-[#55C99A]/25",
    warning: "bg-[#E7B96A]/10 text-[#E7B96A] border border-[#E7B96A]/25",
    error: "bg-[#F07883]/10 text-[#F07883] border border-[#F07883]/25",
    outline: "bg-transparent text-[#A3ADBD] border border-[#252C39]"
  };

  const sizes = {
    xs: "px-2 py-0.5 text-[10px] font-medium tracking-wide",
    sm: "px-2.5 py-0.5 text-xs font-medium",
    md: "px-3 py-1 text-xs font-semibold"
  };

  return (
    <span className={`inline-flex items-center rounded-md font-mono ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status, className = '' }) {
  const norm = String(status || '').toLowerCase().trim();

  let variant = 'default';
  let dotColor = 'bg-[#778397]';
  let label = status;

  if (norm === 'reviewed' || norm === 'completed' || norm === 'published' || norm === 'active') {
    variant = 'success';
    dotColor = 'bg-[#55C99A] animate-pulse';
  } else if (norm === 'under review' || norm === 'in progress' || norm === 'evaluating') {
    variant = 'blue';
    dotColor = 'bg-[#6487FF] animate-pulse';
  } else if (norm === 'submitted' || norm === 'pending') {
    variant = 'warning';
    dotColor = 'bg-[#E7B96A]';
  } else if (norm === 'changes requested' || norm === 'revision needed') {
    variant = 'error';
    dotColor = 'bg-[#F07883]';
  } else if (norm === 'draft') {
    variant = 'default';
    dotColor = 'bg-[#778397]';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
      variant === 'success' ? 'bg-[#55C99A]/10 text-[#55C99A] border border-[#55C99A]/20' :
      variant === 'blue' ? 'bg-[#6487FF]/10 text-[#6487FF] border border-[#6487FF]/20' :
      variant === 'warning' ? 'bg-[#E7B96A]/10 text-[#E7B96A] border border-[#E7B96A]/20' :
      variant === 'error' ? 'bg-[#F07883]/10 text-[#F07883] border border-[#F07883]/20' :
      'bg-[#171C26] text-[#A3ADBD] border border-[#252C39]'
    } ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      <span>{label}</span>
    </span>
  );
}
