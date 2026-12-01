import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";
import type { Todo, NewTodo } from "../services/todoApi";

interface TodosProps {
  todos: Todo[];
  addTodos: (data: NewTodo) => void;
  deleteTodo: (todoId: number) => void;
  completeTodo: (todoId: number) => void;
}

function Home({ todos, addTodos, deleteTodo, completeTodo }: TodosProps) {
  return (
    <main className="todo-page">
      <h1>My Todo List</h1>
      <p className="subtitle">Organize your day, one task at a time.</p>
      <TodoForm addTodo={addTodos} />
      <h2>My Tasks</h2>

      {todos.length === 0 ? (
        <p className="empty-message">No todos yet. Add your first task!</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.todoId}
              todo={todo}
              deleteTodo={deleteTodo}
              completeTodo={completeTodo}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

export default Home;
