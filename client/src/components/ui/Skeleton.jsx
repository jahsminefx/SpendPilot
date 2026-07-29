import React from 'react';

export const Skeleton = ({ className = 'h-4 w-full' }) => {
  return <div className={`bg-slate-800/60 animate-pulse rounded-lg ${className}`} />;
};
