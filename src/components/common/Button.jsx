import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  disabled = false,
  loading = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#6487FF] select-none rounded-lg disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeClasses = {
    xs: "px-2.5 py-1 text-xs gap-1.5",
    sm: "px-3 py-1.5 text-xs font-medium gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-5 py-2.5 text-base gap-2.5"
  };

  const variantClasses = {
    primary: "bg-[#6487FF] text-white hover:bg-[#7998FF] active:bg-[#5274ED] shadow-sm shadow-[#6487FF]/20",
    secondary: "bg-[#171C26] text-[#F3F5F9] border border-[#252C39] hover:bg-[#1C2330] hover:border-[#343D4D] active:bg-[#11151D]",
    outline: "bg-transparent text-[#F3F5F9] border border-[#252C39] hover:bg-[#171C26] hover:border-[#343D4D]",
    ghost: "bg-transparent text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26]/60",
    danger: "bg-[#F07883]/10 text-[#F07883] border border-[#F07883]/30 hover:bg-[#F07883]/20",
    success: "bg-[#55C99A]/10 text-[#55C99A] border border-[#55C99A]/30 hover:bg-[#55C99A]/20",
    subtle: "bg-[#11151D] text-[#A3ADBD] hover:text-white border border-[#252C39]"
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1.5" />
      ) : Icon ? (
        <Icon className={`w-4 h-4 ${size === 'lg' ? 'w-5 h-5' : size === 'xs' ? 'w-3.5 h-3.5' : ''}`} />
      ) : null}
      {children}
      {IconRight && !loading && (
        <IconRight className={`w-4 h-4 ${size === 'lg' ? 'w-5 h-5' : size === 'xs' ? 'w-3.5 h-3.5' : ''}`} />
      )}
    </button>
  );
}
