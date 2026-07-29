import React from 'react';

export const Card = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-700/80 transition-all ${
        onClick ? 'cursor-pointer active:scale-98' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
