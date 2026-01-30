import React from 'react';
import { Undo2, Redo2, Keyboard } from 'lucide-react';

interface HeaderProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onShowShortcuts: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onShowShortcuts,
}) => {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Task Expert Pro
          </h1>
          <p className="mt-2 text-lg text-gray-600 italic">
            Helping you pretend your life is organized. ✨
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-3 rounded-xl transition-all ${
              canUndo
                ? 'bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 text-gray-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-5 h-5" />
          </button>

          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-3 rounded-xl transition-all ${
              canRedo
                ? 'bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 text-gray-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-5 h-5" />
          </button>

          <button
            onClick={onShowShortcuts}
            className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all shadow-md hover:shadow-lg"
            title="Show keyboard shortcuts"
          >
            <Keyboard className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
