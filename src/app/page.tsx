'use client';

import { TodoForm } from '@/components/TodoForm';
import { TodoList } from '@/components/TodoList';
import { useTodos } from '@/hooks/useTodos';

export default function HomePage() {
  const {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
  } = useTodos();

  return (
    <div className="todo-app">
      {/* Add todo form */}
      <section aria-labelledby="add-todo-heading">
        <h2 id="add-todo-heading" className="sr-only">
          Add New Todo
        </h2>
        <TodoForm onSubmit={addTodo} />
      </section>

      {/* Todo list */}
      <section aria-labelledby="todo-list-heading">
        <h2 id="todo-list-heading" className="sr-only">
          Todo List
        </h2>
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
          onClearCompleted={clearCompleted}
          title="Your Todos"
        />
      </section>

      {/* App instructions for screen readers */}
      <section className="sr-only" aria-labelledby="app-instructions-heading">
        <h2 id="app-instructions-heading">
          How to use this todo app
        </h2>
        <ul>
          <li>Add new todos using the form above</li>
          <li>Click or press Enter/Space on checkboxes to mark todos as complete</li>
          <li>Press E to edit a todo item</li>
          <li>Press Delete or Backspace to remove a todo item</li>
          <li>Use the Clear Completed button to remove all completed todos</li>
        </ul>
      </section>
    </div>
  );
}
