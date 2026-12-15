import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-[#778397] py-2 overflow-x-auto whitespace-nowrap">
      <Link to="/" className="hover:text-[#F3F5F9] transition-colors flex items-center">
        <Home className="w-3.5 h-3.5" />
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="w-3 h-3 text-[#343D4D] flex-shrink-0" />
            {isLast || !item.path ? (
              <span className="text-[#A3ADBD] font-medium truncate max-w-[200px]">
                {item.label}
              </span>
            ) : (
              <Link to={item.path} className="hover:text-[#F3F5F9] transition-colors truncate max-w-[200px]">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function EmptyState({
  icon: Icon,
  title = "No data found",
  description = "There are no records matching your current filter criteria.",
  actionLabel,
  onAction,
  actionIcon: ActionIcon
}) {
  return (
    <div className="p-8 sm:p-12 text-center rounded-xl bg-[#11151D] border border-dashed border-[#252C39] flex flex-col items-center justify-center my-4">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#171C26] border border-[#252C39] flex items-center justify-center text-[#6487FF] mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h4 className="text-base font-semibold text-[#F3F5F9]">{title}</h4>
      <p className="text-xs text-[#A3ADBD] max-w-sm mt-1.5 leading-relaxed">{description}</p>
      {actionLabel && (
        <div className="mt-5">
          <button
            onClick={onAction}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#6487FF] text-white hover:bg-[#7998FF] transition-all shadow-sm shadow-[#6487FF]/20"
          >
            {ActionIcon && <ActionIcon className="w-3.5 h-3.5" />}
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}
