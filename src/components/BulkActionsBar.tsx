import React from 'react';
import { CheckCheck, Archive, Trash2, XCircle } from 'lucide-react';

interface BulkActionsBarProps {
  selectedCount: number;
  onBulkComplete: () => void;
  onBulkArchive: () => void;
  onBulkDelete: () => void;
  onClearSelection: () => void;
}

export const BulkActionsBar: React.FC<BulkActionsBarProps> = ({
  selectedCount,
  onBulkComplete,
  onBulkArchive,
  onBulkDelete,
  onClearSelection,
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4">
        <span className="font-bold text-lg">
          {selectedCount} task{selectedCount > 1 ? 's' : ''} selected
        </span>
        
        <div className="h-8 w-px bg-white/30" />
        
        <div className="flex gap-2">
          <button
            onClick={onBulkComplete}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 hover:scale-105"
            title="Mark as complete"
          >
            <CheckCheck className="w-5 h-5" />
            Complete
          </button>
          
          <button
            onClick={onBulkArchive}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 hover:scale-105"
            title="Archive selected"
          >
            <Archive className="w-5 h-5" />
            Archive
          </button>
          
          <button
            onClick={onBulkDelete}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-medium transition-all flex items-center gap-2 hover:scale-105"
            title="Delete selected"
          >
            <Trash2 className="w-5 h-5" />
            Delete
          </button>
        </div>
        
        <div className="h-8 w-px bg-white/30" />
        
        <button
          onClick={onClearSelection}
          className="p-2 hover:bg-white/20 rounded-lg transition-all"
          title="Clear selection"
        >
          <XCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
