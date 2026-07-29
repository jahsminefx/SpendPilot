import React from 'react';

export const Input = React.forwardRef(
  ({ label, error, helperText, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-semibold text-slate-300">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3 text-slate-400 pointer-events-none">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full bg-slate-950 border rounded-xl py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:outline-none focus:border-sky-500 ${
              icon ? 'pl-10 pr-4' : 'px-4'
            } ${error ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800'} ${className}`}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
        {helperText && !error && <p className="text-xs text-slate-500">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
