import React from 'react';
import { Input } from './Input';

export const NairaInput = React.forwardRef(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <Input
        ref={ref}
        label={label}
        error={error}
        type="number"
        step="0.01"
        icon={<span className="font-bold text-sky-400 font-mono text-sm">₦</span>}
        className={`font-mono text-white ${className}`}
        {...props}
      />
    );
  }
);

NairaInput.displayName = 'NairaInput';
