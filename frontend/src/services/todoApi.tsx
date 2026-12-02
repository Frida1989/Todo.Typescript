const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
export interface Todo {
  todoId: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface NewTodo {
  title: string;
  description: string;
}
export interface TodoUpdates {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface EditTodoInput {
  todoId: number;
  updatedData: TodoUpdates;
}

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(`${BASE_URL}/api/todos`);

  if (!response.ok) {
    throw new Error("Could not load todos");
  }

  return response.json();
}
//Add a new Todo
export async function createTodo(data: NewTodo): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/api/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Could not create Todo");
  }

  return response.json();
}

export async function deleteTodoApi(todoId: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/api/todos/${todoId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete Todo");
  }
}

export async function updateTodoApi(
  todoId: number,
  data: TodoUpdates,
): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/api/todos/${todoId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Could not update Todo");
  }

  return response.json();
}
