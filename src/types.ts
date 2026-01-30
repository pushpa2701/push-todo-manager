// Core task types
export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  weight: number; // 0-100, used for calculating parent task progress
}

export type ProgressMode = 'manual' | 'subtasks';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  archived: boolean;
  createdAt: number;
  updatedAt: number;
  dueDate?: number;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  
  // Progress tracking
  progressMode: ProgressMode;
  manualProgress: number; // 0-100
  subtasks: Subtask[];
  
  // UI state
  color?: string;
}

export type SortField = 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title' | 'progress';
export type SortOrder = 'asc' | 'desc';

export interface FilterOptions {
  showCompleted: boolean;
  showArchived: boolean;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  searchQuery: string;
}

export interface SortOptions {
  field: SortField;
  order: SortOrder;
}

// Action types for undo/redo
export type Action = 
  | { type: 'ADD_TASK'; task: Task }
  | { type: 'UPDATE_TASK'; taskId: string; updates: Partial<Task> }
  | { type: 'DELETE_TASK'; task: Task }
  | { type: 'BULK_COMPLETE'; taskIds: string[]; previousStates: { id: string; completed: boolean }[] }
  | { type: 'BULK_ARCHIVE'; taskIds: string[]; previousStates: { id: string; archived: boolean }[] }
  | { type: 'BULK_DELETE'; tasks: Task[] };
