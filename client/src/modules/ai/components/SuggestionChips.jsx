import React from 'react';

export const SuggestionChips = ({ onSelectChip }) => {
  const chips = [
    'View report',
    'Show cash flow',
    'Create budget',
    'Analyse spending',
    'What is my cash position?',
  ];

  return (
    <div className="flex flex-wrap gap-1.5 pt-2">
      {chips.map((chip, idx) => (
        <button
          key={idx}
          onClick={() => onSelectChip(chip)}
          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-full text-[10px] text-slate-300 hover:text-white transition-all font-medium"
        >
          {chip}
        </button>
      ))}
    </div>
  );
};
