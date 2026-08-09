import React from 'react';

export const SectionTitle = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className="w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100 uppercase tracking-wide">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm md:text-base text-zinc-400 mt-2 max-w-2xl font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
};
