import React from 'react';
import { X, Zap } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + N', description: 'Create new task (focus input)' },
    { key: 'Ctrl + Z', description: 'Undo last action' },
    { key: 'Ctrl + Y', description: 'Redo action' },
    { key: 'Ctrl + F', description: 'Focus search' },
    { key: 'Ctrl + A', description: 'Select all visible tasks' },
    { key: 'Ctrl + D', description: 'Deselect all tasks' },
    { key: 'Delete', description: 'Delete selected tasks' },
    { key: 'Escape', description: 'Close modals / Clear search' },
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
            <Zap className="w-8 h-8 text-purple-600" />
            Keyboard Shortcuts
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-3">
          {shortcuts.map(({ key, description }) => (
            <div 
              key={key}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-100 hover:border-purple-300 transition-colors"
            >
              <span className="text-gray-700 font-medium">{description}</span>
              <kbd className="px-4 py-2 bg-white text-purple-700 font-bold rounded-lg shadow-md border-2 border-purple-200">
                {key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
          <p className="text-sm text-gray-600 text-center">
            💡 <strong>Pro tip:</strong> Use these shortcuts to zoom through your tasks like a productivity ninja! 🥷
          </p>
        </div>
      </div>
    </div>
  );
};
