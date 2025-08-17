export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoFormData {
  text: string;
}

export interface UseTodosReturn {
  todos: Todo[];
  addTodo: (text: string) => void;
  updateTodo: (id: string, updates: Partial<Omit<Todo, 'id'>>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  getActiveTodos: () => Todo[];
  getCompletedTodos: () => Todo[];
}
