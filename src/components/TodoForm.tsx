'use client';

import { useState, useRef, FormEvent } from 'react';

interface TodoFormProps {
  onSubmit: (text: string) => void;
  className?: string;
}

export const TodoForm = ({ onSubmit, className = '' }: TodoFormProps) => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const trimmedText = text.trim();
    
    // Validation
    if (!trimmedText) {
      setError('Please enter a todo item');
      inputRef.current?.focus();
      return;
    }
    
    if (trimmedText.length > 200) {
      setError('Todo item must be 200 characters or less');
      inputRef.current?.focus();
      return;
    }
    
    // Clear any existing errors
    setError('');
    
    // Submit the todo
    onSubmit(trimmedText);
    
    // Reset form
    setText('');
    
    // Announce success to screen readers
    const announcement = document.getElementById('todo-form-announcements');
    if (announcement) {
      announcement.textContent = `Added todo: ${trimmedText}`;
      setTimeout(() => {
        announcement.textContent = '';
      }, 1000);
    }
  };

  const handleInputChange = (value: string) => {
    setText(value);
    // Clear error when user starts typing
    if (error && value.trim()) {
      setError('');
    }
  };

  const isDisabled = !text.trim() || text.trim().length > 200;

  return (
    <form 
      className={`todo-form ${className}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="todo-form__wrapper">
        <div className="todo-form__input-group">
          <label 
            htmlFor="todo-input"
            className="todo-form__label"
          >
            Add a new todo
          </label>
          <input
            ref={inputRef}
            id="todo-input"
            type="text"
            value={text}
            onChange={(e) => handleInputChange(e.target.value)}
            className={`todo-form__input ${error ? 'todo-form__input--error' : ''}`}
            placeholder="What needs to be done?"
            maxLength={250} // Allow slightly more than 200 for better UX
            aria-invalid={!!error}
            aria-describedby={error ? 'todo-input-error' : 'todo-input-help'}
          />
          <div id="todo-input-help" className="sr-only">
            Enter a todo item up to 200 characters
          </div>
          {error && (
            <div 
              id="todo-input-error"
              className="todo-form__error"
              role="alert"
              aria-live="polite"
            >
              {error}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={isDisabled}
          className="todo-form__button"
          aria-describedby="add-button-help"
        >
          Add Todo
        </button>
        <div id="add-button-help" className="sr-only">
          Click to add the todo item to your list
        </div>
      </div>
      
      {/* Screen reader announcements */}
      <div 
        id="todo-form-announcements"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      />
    </form>
  );
};
