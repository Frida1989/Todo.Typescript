import TodoItem from "../components/TodoItem";
import type { Todo, NewTodo } from "../services/todoApi";
import { Link } from "react-router-dom";

interface TodosProps {
  todos: Todo[];
  addTodos: (data: NewTodo) => void;
  deleteTodo: (todoId: number) => void;
  completeTodo: (todoId: number) => void;
}

function Home({ todos, deleteTodo, completeTodo }: TodosProps) {
  return (
    <div>
      <h1>My Todo App</h1>
      <Link to="/todos/new">
        <button>Add New Todo</button>
      </Link>

      {todos.length === 0 ? (
        <p>No todos yet. Add your first Todo!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.todoId}
            todo={todo}
            deleteTodo={deleteTodo}
            completeTodo={completeTodo}
          />
        ))
      )}
    </div>
  );
}

export default Home;
