import React, { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { ProgressMode } from '../types';

interface AddTaskFormProps {
  onAdd: (title: string, progressMode: ProgressMode) => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [progressMode, setProgressMode] = useState<ProgressMode>('manual');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd(title.trim(), progressMode);
    setTitle('');
    setIsExpanded(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="relative">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          placeholder="✨ What magical task shall we pretend to do today?"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all placeholder-gray-400 shadow-lg"
        />
        
        {isExpanded && (
          <div className="mt-3 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 animate-slide-down">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              <Sparkles className="w-4 h-4 inline mr-2 text-purple-500" />
              Progress Tracking Mode:
            </label>
            
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  value="manual"
                  checked={progressMode === 'manual'}
                  onChange={(e) => setProgressMode(e.target.value as ProgressMode)}
                  className="sr-only peer"
                />
                <div className="p-4 border-2 border-gray-300 rounded-xl peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-primary-300 transition-all">
                  <div className="font-semibold text-gray-900">🎚️ Manual Slider</div>
                  <div className="text-sm text-gray-600 mt-1">Slide your way to fake productivity</div>
                </div>
              </label>
              
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  value="subtasks"
                  checked={progressMode === 'subtasks'}
                  onChange={(e) => setProgressMode(e.target.value as ProgressMode)}
                  className="sr-only peer"
                />
                <div className="p-4 border-2 border-gray-300 rounded-xl peer-checked:border-accent-500 peer-checked:bg-accent-50 hover:border-accent-300 transition-all">
                  <div className="font-semibold text-gray-900">✅ Subtasks</div>
                  <div className="text-sm text-gray-600 mt-1">Break it down for extra satisfaction</div>
                </div>
              </label>
            </div>
            
            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-pink-500 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5 inline mr-2" />
                Add Task
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  setTitle('');
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
};
