import { useState, useCallback } from 'react';
import { Action } from '../types';

const MAX_HISTORY = 50;

export const useUndoRedo = () => {
  const [undoStack, setUndoStack] = useState<Action[]>([]);
  const [redoStack, setRedoStack] = useState<Action[]>([]);

  const pushUndo = useCallback((action: Action) => {
    setUndoStack(prev => {
      const next = [...prev, action];
      // Keep only last MAX_HISTORY items
      if (next.length > MAX_HISTORY) {
        return next.slice(-MAX_HISTORY);
      }
      return next;
    });
    // Clear redo stack when new action is performed
    setRedoStack([]);
  }, []);

  const undo = useCallback((): Action | null => {
    if (undoStack.length === 0) return null;
    
    const action = undoStack[undoStack.length - 1];
    setUndoStack(prev => prev.slice(0, -1));
    setRedoStack(prev => [...prev, action]);
    
    return action;
  }, [undoStack]);

  const redo = useCallback((): Action | null => {
    if (redoStack.length === 0) return null;
    
    const action = redoStack[redoStack.length - 1];
    setRedoStack(prev => prev.slice(0, -1));
    setUndoStack(prev => [...prev, action]);
    
    return action;
  }, [redoStack]);

  const canUndo = undoStack.length > 0;
  const canRedo = redoStack.length > 0;

  return {
    pushUndo,
    undo,
    redo,
    canUndo,
    canRedo,
  };
};
