import React, { useState } from 'react';
import { Task, Subtask } from '../types';
import { CheckCircle2, Circle, Trash2, Archive, Edit2, Plus, X } from 'lucide-react';
import { calculateProgress, getPriorityColor, formatDate } from '../utils';

interface TaskItemProps {
  task: Task;
  isSelected: boolean;
  onToggleComplete: () => void;
  onToggleSelect: () => void;
  onUpdate: (updates: Partial<Task>) => void;
  onDelete: () => void;
  colorIndex: number;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  isSelected,
  onToggleComplete,
  onToggleSelect,
  onUpdate,
  onDelete,
  colorIndex,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  
  const progress = calculateProgress(task);
  const priorityColors = getPriorityColor(task.priority);

  const gradients = [
    'from-purple-400 via-pink-400 to-red-400',
    'from-blue-400 via-cyan-400 to-teal-400',
    'from-green-400 via-emerald-400 to-cyan-400',
    'from-orange-400 via-red-400 to-pink-400',
    'from-indigo-400 via-purple-400 to-pink-400',
    'from-pink-400 via-rose-400 to-red-400',
  ];
  const gradient = gradients[colorIndex % gradients.length];

  const handleSave = () => {
    onUpdate({
      title: editTitle,
      description: editDescription,
    });
    setIsEditing(false);
  };

  const handleToggleSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks.map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    onUpdate({ subtasks: updatedSubtasks });
  };

  const handleAddSubtask = () => {
    const title = prompt('Subtask title:');
    if (!title) return;
    
    const weight = Number.parseInt(prompt('Weight (1-100):', '10') || '10');
    const newSubtask: Subtask = {
      id: `${Date.now()}-${Math.random()}`,
      title,
      completed: false,
      weight: Math.max(1, Math.min(100, weight)),
    };
    
    onUpdate({ subtasks: [...task.subtasks, newSubtask] });
  };

  const handleDeleteSubtask = (subtaskId: string) => {
    onUpdate({ subtasks: task.subtasks.filter(st => st.id !== subtaskId) });
  };

  return (
    <div
      className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
        isSelected ? 'ring-4 ring-primary-400' : ''
      } ${task.completed ? 'opacity-70' : ''} animate-slide-up`}
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-100">
        <div
          className={`h-full bg-gradient-to-r ${gradient} transition-all duration-500`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-5 pt-6">
        <div className="flex items-start gap-3">
          {/* Select checkbox */}
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="mt-1 w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
          />

          {/* Complete checkbox */}
          <button
            onClick={onToggleComplete}
            className="mt-0.5 text-gray-400 hover:text-primary-600 transition-colors"
          >
            {task.completed ? (
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={3}
                  placeholder="Description (optional)"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3
                  className={`text-lg font-semibold text-gray-900 cursor-pointer hover:text-primary-600 transition-colors ${
                    task.completed ? 'line-through' : ''
                  }`}
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {task.title}
                </h3>
                
                {task.description && (
                  <p className="mt-1 text-sm text-gray-600">{task.description}</p>
                )}

                {/* Metadata */}
                <div className="mt-3 flex flex-wrap gap-2 items-center">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors}`}>
                    {task.priority}
                  </span>
                  
                  <span className="text-xs text-gray-500">
                    {progress}% complete
                  </span>
                  
                  {task.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium bg-accent-100 text-accent-700 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                  
                  <span className="text-xs text-gray-400">
                    {formatDate(task.updatedAt)}
                  </span>
                </div>

                {/* Subtasks */}
                {isExpanded && task.subtasks.length > 0 && (
                  <div className="mt-4 space-y-2 pl-4 border-l-2 border-gray-200">
                    {task.subtasks.map(subtask => (
                      <div key={subtask.id} className="flex items-center gap-2 group/subtask">
                        <input
                          type="checkbox"
                          checked={subtask.completed}
                          onChange={() => handleToggleSubtask(subtask.id)}
                          className="w-4 h-4 rounded border-gray-300 text-accent-600 focus:ring-accent-500"
                        />
                        <span className={`flex-1 text-sm ${subtask.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                          {subtask.title}
                        </span>
                        <span className="text-xs text-gray-400">w:{subtask.weight}</span>
                        <button
                          onClick={() => handleDeleteSubtask(subtask.id)}
                          className="opacity-0 group-hover/subtask:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Progress slider (manual mode) */}
                {isExpanded && task.progressMode === 'manual' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Manual Progress: {task.manualProgress}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={task.manualProgress}
                      onChange={(e) => onUpdate({ manualProgress: Number.parseInt(e.target.value) })}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Actions */}
          {!isEditing && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              
              {task.progressMode === 'subtasks' && (
                <button
                  onClick={handleAddSubtask}
                  className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Add subtask"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
              
              <button
                onClick={() => onUpdate({ archived: !task.archived })}
                className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
                title={task.archived ? 'Unarchive' : 'Archive'}
              >
                <Archive className="w-4 h-4" />
              </button>
              
              <button
                onClick={onDelete}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
