'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import type { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Omit<Todo, 'id'>>) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [error, setError] = useState('');
  const editInputRef = useRef<HTMLInputElement>(null);
  const itemRef = useRef<HTMLLIElement>(null);

  const handleToggle = () => {
    onToggle(todo.id);
    
    // Announce state change to screen readers
    const announcement = document.getElementById('todo-announcements');
    if (announcement) {
      const status = todo.completed ? 'marked as incomplete' : 'marked as complete';
      announcement.textContent = `Todo "${todo.text}" ${status}`;
      setTimeout(() => {
        announcement.textContent = '';
      }, 1000);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setError('');
    // Focus the input after state update
    setTimeout(() => {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }, 0);
  };

  const handleSaveEdit = () => {
    const trimmedText = editText.trim();
    
    if (!trimmedText) {
      setError('Todo item cannot be empty');
      editInputRef.current?.focus();
      return;
    }
    
    if (trimmedText.length > 200) {
      setError('Todo item must be 200 characters or less');
      editInputRef.current?.focus();
      return;
    }
    
    onUpdate(todo.id, { text: trimmedText });
    setIsEditing(false);
    setError('');
    
    // Announce update to screen readers
    const announcement = document.getElementById('todo-announcements');
    if (announcement) {
      announcement.textContent = `Todo updated to: ${trimmedText}`;
      setTimeout(() => {
        announcement.textContent = '';
      }, 1000);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(todo.text);
    setError('');
  };

  const handleDelete = () => {
    // Simple confirmation for better UX
    if (window.confirm(`Are you sure you want to delete "${todo.text}"?`)) {
      onDelete(todo.id);
      
      // Announce deletion to screen readers
      const announcement = document.getElementById('todo-announcements');
      if (announcement) {
        announcement.textContent = `Todo "${todo.text}" deleted`;
        setTimeout(() => {
          announcement.textContent = '';
        }, 1000);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (isEditing) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSaveEdit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleCancelEdit();
      }
    } else {
      // Keyboard shortcuts for non-editing state
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        handleEdit();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        handleDelete();
      }
    }
  };

  return (
    <li 
      ref={itemRef}
      className="todo-item"
      role="listitem"
    >
      <div className="todo-item__content">
        {/* Custom checkbox for better styling and accessibility */}
        <button
          type="button"
          onClick={handleToggle}
          className={`todo-item__checkbox ${todo.completed ? 'todo-item__checkbox--checked' : ''}`}
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
          aria-pressed={todo.completed}
          tabIndex={isEditing ? -1 : 0}
        />
        
        {isEditing ? (
          <div className="todo-item__edit-group" style={{ flex: 1 }}>
            <input
              ref={editInputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`todo-form__input ${error ? 'todo-form__input--error' : ''}`}
              maxLength={250}
              aria-invalid={!!error}
              aria-describedby={error ? 'edit-error' : undefined}
              style={{ marginBottom: error ? '4px' : 0 }}
            />
            {error && (
              <div 
                id="edit-error"
                className="todo-form__error"
                role="alert"
                aria-live="polite"
              >
                {error}
              </div>
            )}
          </div>
        ) : (
          <span
            className={`todo-item__text ${todo.completed ? 'todo-item__text--completed' : ''}`}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="button"
            aria-label={`Todo: ${todo.text}. Status: ${todo.completed ? 'completed' : 'active'}. Press Enter or Space to toggle, E to edit, Delete to remove.`}
          >
            {todo.text}
          </span>
        )}
        
        <div className="todo-item__actions">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="todo-item__button"
                aria-label="Save changes"
                title="Save (Enter)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="todo-item__button"
                aria-label="Cancel editing"
                title="Cancel (Escape)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleEdit}
                className="todo-item__button"
                aria-label={`Edit "${todo.text}"`}
                title="Edit (E)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="todo-item__button todo-item__button--danger"
                aria-label={`Delete "${todo.text}"`}
                title="Delete (Del)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
};
