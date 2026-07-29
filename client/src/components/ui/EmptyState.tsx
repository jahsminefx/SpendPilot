import React from 'react';
import { FolderOpen } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Data Found',
  description = 'There are no records matching your request.',
  action,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-slate-800/80 text-slate-400 flex items-center justify-center mx-auto">
        <FolderOpen className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-white text-base">{title}</h4>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">{description}</p>
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
};
