'use client';

import { TodoItem } from './TodoItem';
import type { Todo } from '@/types/todo';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Omit<Todo, 'id'>>) => void;
  onClearCompleted: () => void;
  title?: string;
  className?: string;
}

export const TodoList = ({ 
  todos, 
  onToggle, 
  onDelete, 
  onUpdate, 
  onClearCompleted,
  title = "Your Todos",
  className = '' 
}: TodoListProps) => {
  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);
  const hasCompletedTodos = completedTodos.length > 0;

  return (
    <div className={`todo-list ${className}`}>
      <header className="todo-list__header">
        <h2 className="todo-list__title" id="todo-list-title">
          {title}
        </h2>
        {todos.length > 0 && (
          <div className="todo-list__stats" aria-live="polite">
            <span className="sr-only">Todo statistics: </span>
            {activeTodos.length} active, {completedTodos.length} completed
            {hasCompletedTodos && (
              <button
                type="button"
                onClick={onClearCompleted}
                className="todo-list__clear-button"
                aria-label={`Clear ${completedTodos.length} completed todos`}
              >
                Clear Completed
              </button>
            )}
          </div>
        )}
      </header>

      {todos.length === 0 ? (
        <div className="todo-list__empty">
          <p>No todos yet. Add one above to get started!</p>
        </div>
      ) : (
        <ul 
          className="todo-list__items"
          role="list"
          aria-labelledby="todo-list-title"
          aria-describedby="todo-list-help"
        >
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </ul>
      )}

      {/* Screen reader help text */}
      <div id="todo-list-help" className="sr-only">
        Use keyboard shortcuts: Enter or Space to toggle completion, E to edit, Delete to remove
      </div>

      {/* Screen reader announcements */}
      <div 
        id="todo-announcements"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      />
    </div>
  );
};
