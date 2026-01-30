import { useState, useEffect, useCallback } from 'react';
import { Task, FilterOptions, SortOptions } from '../types';
import { storage } from '../storage';
import { createTask, calculateProgress } from '../utils';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<string>>(new Set());

  // Load tasks from storage on mount
  useEffect(() => {
    const loaded = storage.loadTasks();
    setTasks(loaded);
  }, []);

  // Save tasks to storage whenever they change
  useEffect(() => {
    storage.saveTasks(tasks);
  }, [tasks]);

  // Add a new task
  const addTask = useCallback((title: string, overrides?: Partial<Task>) => {
    const task = createTask(title, overrides);
    setTasks(prev => [task, ...prev]);
    return task;
  }, []);

  // Update a task
  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, ...updates, updatedAt: Date.now() }
        : task
    ));
  }, []);

  // Delete a task
  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
    setSelectedTaskIds(prev => {
      const next = new Set(prev);
      next.delete(taskId);
      return next;
    });
  }, []);

  // Delete multiple tasks
  const deleteTasks = useCallback((taskIds: string[]) => {
    setTasks(prev => prev.filter(task => !taskIds.includes(task.id)));
    setSelectedTaskIds(new Set());
  }, []);

  // Toggle task completion
  const toggleComplete = useCallback((taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, updatedAt: Date.now() }
        : task
    ));
  }, []);

  // Bulk complete tasks
  const bulkComplete = useCallback((taskIds: string[], completed: boolean) => {
    setTasks(prev => prev.map(task => 
      taskIds.includes(task.id)
        ? { ...task, completed, updatedAt: Date.now() }
        : task
    ));
  }, []);

  // Bulk archive tasks
  const bulkArchive = useCallback((taskIds: string[], archived: boolean) => {
    setTasks(prev => prev.map(task => 
      taskIds.includes(task.id)
        ? { ...task, archived, updatedAt: Date.now() }
        : task
    ));
  }, []);

  // Toggle task selection
  const toggleSelect = useCallback((taskId: string) => {
    setSelectedTaskIds(prev => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }, []);

  // Select all visible tasks
  const selectAll = useCallback((taskIds: string[]) => {
    setSelectedTaskIds(new Set(taskIds));
  }, []);

  // Clear selection
  const clearSelection = useCallback(() => {
    setSelectedTaskIds(new Set());
  }, []);

  return {
    tasks,
    selectedTaskIds,
    addTask,
    updateTask,
    deleteTask,
    deleteTasks,
    toggleComplete,
    bulkComplete,
    bulkArchive,
    toggleSelect,
    selectAll,
    clearSelection,
  };
};

// Filter and sort tasks
export const useFilteredTasks = (
  tasks: Task[],
  filters: FilterOptions,
  sort: SortOptions
): Task[] => {
  const filtered = tasks.filter(task => {
    // Filter by archived
    if (!filters.showArchived && task.archived) return false;
    
    // Filter by completed
    if (!filters.showCompleted && task.completed && !task.archived) return false;
    
    // Filter by priority
    if (filters.priority && task.priority !== filters.priority) return false;
    
    // Filter by tags
    if (filters.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => task.tags.includes(tag));
      if (!hasTag) return false;
    }
    
    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.description?.toLowerCase().includes(query);
      const matchTags = task.tags.some(tag => tag.toLowerCase().includes(query));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    
    return true;
  });

  // Sort tasks
  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;
    
    switch (sort.field) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'createdAt':
        comparison = a.createdAt - b.createdAt;
        break;
      case 'updatedAt':
        comparison = a.updatedAt - b.updatedAt;
        break;
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) comparison = 0;
        else if (!a.dueDate) comparison = 1;
        else if (!b.dueDate) comparison = -1;
        else comparison = a.dueDate - b.dueDate;
        break;
      case 'priority':
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case 'progress':
        comparison = calculateProgress(a) - calculateProgress(b);
        break;
    }
    
    return sort.order === 'asc' ? comparison : -comparison;
  });

  return sorted;
};
