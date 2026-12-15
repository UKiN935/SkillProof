import React from 'react';

export function Input({
  label,
  error,
  helperText,
  icon: Icon,
  className = '',
  id,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#A3ADBD]">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#778397]">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={inputId}
          className={`w-full bg-[#11151D] border border-[#252C39] focus:border-[#6487FF] focus:ring-1 focus:ring-[#6487FF] rounded-lg px-3.5 py-2 text-sm text-[#F3F5F9] placeholder-[#778397] transition-all outline-none ${
            Icon ? 'pl-9' : ''
          } ${error ? 'border-[#F07883] focus:border-[#F07883] focus:ring-[#F07883]' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-[#F07883]">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#778397]">{helperText}</p>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  helperText,
  className = '',
  rows = 4,
  id,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#A3ADBD]">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={`w-full bg-[#11151D] border border-[#252C39] focus:border-[#6487FF] focus:ring-1 focus:ring-[#6487FF] rounded-lg px-3.5 py-2 text-sm text-[#F3F5F9] placeholder-[#778397] transition-all outline-none resize-y ${
          error ? 'border-[#F07883] focus:border-[#F07883] focus:ring-[#F07883]' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#F07883]">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#778397]">{helperText}</p>}
    </div>
  );
}

export function Select({
  label,
  error,
  helperText,
  options = [],
  className = '',
  id,
  children,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#A3ADBD]">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`w-full bg-[#11151D] border border-[#252C39] focus:border-[#6487FF] focus:ring-1 focus:ring-[#6487FF] rounded-lg px-3 py-2 text-sm text-[#F3F5F9] transition-all outline-none cursor-pointer ${
          error ? 'border-[#F07883] focus:border-[#F07883] focus:ring-[#F07883]' : ''
        } ${className}`}
        {...props}
      >
        {options.length > 0
          ? options.map(opt => (
              <option key={opt.value} value={opt.value} className="bg-[#11151D] text-[#F3F5F9]">
                {opt.label}
              </option>
            ))
          : children}
      </select>
      {error && <p className="text-xs text-[#F07883]">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#778397]">{helperText}</p>}
    </div>
  );
}
