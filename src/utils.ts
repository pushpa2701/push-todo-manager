import { Task, Subtask } from './types';

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
};

// Calculate task progress based on its mode
export const calculateProgress = (task: Task): number => {
  if (task.progressMode === 'manual') {
    return task.manualProgress;
  }
  
  // Subtask-based progress
  if (task.subtasks.length === 0) return 0;
  
  const totalWeight = task.subtasks.reduce((sum, st) => sum + st.weight, 0);
  if (totalWeight === 0) return 0;
  
  const completedWeight = task.subtasks
    .filter(st => st.completed)
    .reduce((sum, st) => sum + st.weight, 0);
  
  return Math.round((completedWeight / totalWeight) * 100);
};

// Create a new task with default values
export const createTask = (title: string, overrides?: Partial<Task>): Task => {
  const now = Date.now();
  return {
    id: generateId(),
    title,
    description: '',
    completed: false,
    archived: false,
    createdAt: now,
    updatedAt: now,
    priority: 'medium',
    tags: [],
    progressMode: 'manual',
    manualProgress: 0,
    subtasks: [],
    ...overrides,
  };
};

// Create a new subtask
export const createSubtask = (title: string, weight: number = 10): Subtask => {
  return {
    id: generateId(),
    title,
    completed: false,
    weight,
  };
};

// Get priority color classes
export const getPriorityColor = (priority: 'low' | 'medium' | 'high'): string => {
  switch (priority) {
    case 'high':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'medium':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'low':
      return 'text-green-600 bg-green-50 border-green-200';
  }
};

// Format date
export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// Get task color gradient
export const getTaskColorGradient = (index: number): string => {
  const gradients = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-teal-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
    'from-pink-500 to-rose-500',
  ];
  return gradients[index % gradients.length];
};
