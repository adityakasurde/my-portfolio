import React from 'react';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  download = false,
  href = '',
  target = '_blank',
  rel = 'noopener noreferrer',
  ariaLabel
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed text-sm px-5 py-2.5';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-zinc-100 shadow-md shadow-blue-900/20 active:scale-[0.98]',
    secondary: 'bg-emerald-600 hover:bg-emerald-500 text-zinc-100 shadow-md shadow-emerald-900/20 active:scale-[0.98]',
    outline: 'border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-300 active:scale-[0.98]',
    text: 'text-zinc-400 hover:text-zinc-100 bg-transparent py-2 px-3',
    disabledPlaceholder: 'border border-zinc-800 bg-zinc-900/50 text-zinc-500 cursor-not-allowed opacity-60'
  };

  const finalClassName = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    if (disabled || variant === 'disabledPlaceholder') {
      return (
        <span className={finalClassName} aria-disabled="true">
          {children}
        </span>
      );
    }
    return (
      <a
        href={href}
        className={finalClassName}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={finalClassName}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
