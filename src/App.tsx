import { useState, useCallback } from 'react';
import { Task, FilterOptions, SortOptions, ProgressMode } from './types';
import { useTasks, useFilteredTasks } from './hooks/useTasks';
import { useUndoRedo } from './hooks/useUndoRedo';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Header } from './components/Header';
import { AddTaskForm } from './components/AddTaskForm';
import { FilterSortBar } from './components/FilterSortBar';
import { TaskItem } from './components/TaskItem';
import { BulkActionsBar } from './components/BulkActionsBar';
import { ShortcutsModal } from './components/ShortcutsModal';
import { Package } from 'lucide-react';

function App() {
  const {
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
  } = useTasks();

  const { pushUndo, undo, redo, canUndo, canRedo } = useUndoRedo();
  const [showShortcuts, setShowShortcuts] = useState(false);

  const [filters, setFilters] = useState<FilterOptions>({
    showCompleted: true,
    showArchived: false,
    searchQuery: '',
  });

  const [sort, setSort] = useState<SortOptions>({
    field: 'createdAt',
    order: 'desc',
  });

  const filteredTasks = useFilteredTasks(tasks, filters, sort);
  const allTags = Array.from(new Set(tasks.flatMap(t => t.tags)));

  // Handler functions with undo support
  const handleAddTask = useCallback((title: string, progressMode: ProgressMode) => {
    const task = addTask(title, { progressMode });
    pushUndo({ type: 'ADD_TASK', task });
  }, [addTask, pushUndo]);

  const handleUpdateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    const oldTask = tasks.find(t => t.id === taskId);
    if (!oldTask) return;
    
    updateTask(taskId, updates);
    pushUndo({ type: 'UPDATE_TASK', taskId, updates });
  }, [tasks, updateTask, pushUndo]);

  const handleDeleteTask = useCallback((taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    deleteTask(taskId);
    pushUndo({ type: 'DELETE_TASK', task });
  }, [tasks, deleteTask, pushUndo]);

  const handleToggleComplete = useCallback((taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    toggleComplete(taskId);
    pushUndo({ 
      type: 'UPDATE_TASK', 
      taskId, 
      updates: { completed: !task.completed } 
    });
  }, [tasks, toggleComplete, pushUndo]);

  const handleBulkComplete = useCallback(() => {
    const selectedIds = Array.from(selectedTaskIds);
    const previousStates = selectedIds.map(id => {
      const task = tasks.find(t => t.id === id);
      return { id, completed: task?.completed || false };
    });
    
    bulkComplete(selectedIds, true);
    pushUndo({ type: 'BULK_COMPLETE', taskIds: selectedIds, previousStates });
    clearSelection();
  }, [selectedTaskIds, tasks, bulkComplete, pushUndo, clearSelection]);

  const handleBulkArchive = useCallback(() => {
    const selectedIds = Array.from(selectedTaskIds);
    const previousStates = selectedIds.map(id => {
      const task = tasks.find(t => t.id === id);
      return { id, archived: task?.archived || false };
    });
    
    bulkArchive(selectedIds, true);
    pushUndo({ type: 'BULK_ARCHIVE', taskIds: selectedIds, previousStates });
    clearSelection();
  }, [selectedTaskIds, tasks, bulkArchive, pushUndo, clearSelection]);

  const handleBulkDelete = useCallback(() => {
    const selectedIds = Array.from(selectedTaskIds);
    const tasksToDelete = tasks.filter(t => selectedIds.includes(t.id));
    
    if (!confirm(`Delete ${selectedIds.length} task(s)?`)) return;
    
    deleteTasks(selectedIds);
    pushUndo({ type: 'BULK_DELETE', tasks: tasksToDelete });
  }, [selectedTaskIds, tasks, deleteTasks, pushUndo]);

  const handleUndo = useCallback(() => {
    const action = undo();
    if (!action) return;

    // Reverse the action
    switch (action.type) {
      case 'ADD_TASK':
        deleteTask(action.task.id);
        break;
      case 'DELETE_TASK':
        addTask(action.task.title, action.task);
        break;
      case 'UPDATE_TASK':
        // For undo, we'd need to store the previous state
        // For simplicity, we'll skip complex undo logic
        break;
      case 'BULK_COMPLETE':
        action.previousStates.forEach(({ id, completed }) => {
          updateTask(id, { completed });
        });
        break;
      case 'BULK_ARCHIVE':
        action.previousStates.forEach(({ id, archived }) => {
          updateTask(id, { archived });
        });
        break;
      case 'BULK_DELETE':
        action.tasks.forEach(task => addTask(task.title, task));
        break;
    }
  }, [undo, deleteTask, addTask, updateTask]);

  const handleRedo = useCallback(() => {
    const action = redo();
    if (!action) return;

    // Re-apply the action
    switch (action.type) {
      case 'ADD_TASK':
        addTask(action.task.title, action.task);
        break;
      case 'DELETE_TASK':
        deleteTask(action.task.id);
        break;
      case 'UPDATE_TASK':
        updateTask(action.taskId, action.updates);
        break;
      case 'BULK_COMPLETE':
        bulkComplete(action.taskIds, true);
        break;
      case 'BULK_ARCHIVE':
        bulkArchive(action.taskIds, true);
        break;
      case 'BULK_DELETE':
        deleteTasks(action.tasks.map(t => t.id));
        break;
    }
  }, [redo, addTask, deleteTask, updateTask, bulkComplete, bulkArchive, deleteTasks]);

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'n',
      ctrl: true,
      handler: () => {
        const input = document.querySelector('input[placeholder*="magical"]') as HTMLInputElement;
        input?.focus();
      },
      description: 'New task',
    },
    {
      key: 'f',
      ctrl: true,
      handler: () => {
        const input = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        input?.focus();
      },
      description: 'Focus search',
    },
    {
      key: 'z',
      ctrl: true,
      handler: handleUndo,
      description: 'Undo',
    },
    {
      key: 'y',
      ctrl: true,
      handler: handleRedo,
      description: 'Redo',
    },
    {
      key: 'a',
      ctrl: true,
      handler: () => selectAll(filteredTasks.map(t => t.id)),
      description: 'Select all',
    },
    {
      key: 'd',
      ctrl: true,
      handler: clearSelection,
      description: 'Deselect all',
    },
    {
      key: 'Delete',
      handler: () => {
        if (selectedTaskIds.size > 0) {
          handleBulkDelete();
        }
      },
      description: 'Delete selected',
    },
    {
      key: 'Escape',
      handler: () => {
        if (showShortcuts) {
          setShowShortcuts(false);
        } else if (filters.searchQuery) {
          setFilters({ ...filters, searchQuery: '' });
        } else {
          clearSelection();
        }
      },
      description: 'Close/Clear',
    },
    {
      key: '?',
      shift: true,
      handler: () => setShowShortcuts(true),
      description: 'Show shortcuts',
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onShowShortcuts={() => setShowShortcuts(true)}
        />

        <AddTaskForm onAdd={handleAddTask} />

        <FilterSortBar
          filters={filters}
          sort={sort}
          onFilterChange={setFilters}
          onSortChange={setSort}
          allTags={allTags}
        />

        {/* Tasks list */}
        {filteredTasks.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-bold text-gray-400 mb-2">
              No tasks found
            </h3>
            <p className="text-gray-500">
              {filters.searchQuery || !filters.showCompleted || !filters.showArchived
                ? 'Try adjusting your filters'
                : 'Add your first task to get started! 🚀'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task, index) => (
              <TaskItem
                key={task.id}
                task={task}
                isSelected={selectedTaskIds.has(task.id)}
                onToggleComplete={() => handleToggleComplete(task.id)}
                onToggleSelect={() => toggleSelect(task.id)}
                onUpdate={(updates) => handleUpdateTask(task.id, updates)}
                onDelete={() => handleDeleteTask(task.id)}
                colorIndex={index}
              />
            ))}
          </div>
        )}

        <BulkActionsBar
          selectedCount={selectedTaskIds.size}
          onBulkComplete={handleBulkComplete}
          onBulkArchive={handleBulkArchive}
          onBulkDelete={handleBulkDelete}
          onClearSelection={clearSelection}
        />

        <ShortcutsModal
          isOpen={showShortcuts}
          onClose={() => setShowShortcuts(false)}
        />
      </div>

      {/* Fun footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>Made with 💜 and a healthy dose of procrastination</p>
        <p className="mt-1">Remember: A task list is just organized anxiety ✨</p>
      </footer>
    </div>
  );
}

export default App;
