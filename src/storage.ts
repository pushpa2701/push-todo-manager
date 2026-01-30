import { Task } from './types';

const STORAGE_KEY = 'task-expert-pro-tasks';

export const storage = {
  // Load all tasks from localStorage
  loadTasks: (): Task[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      return [];
    }
  },

  // Save tasks to localStorage
  saveTasks: (tasks: Task[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  },

  // Clear all tasks
  clearTasks: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear tasks:', error);
    }
  },
};
