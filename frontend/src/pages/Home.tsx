import { useState } from "react";
import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";
import type { Todo, NewTodo } from "../services/todoApi";

interface TodosProps {
  todos: Todo[];
  addTodos: (data: NewTodo) => void;
  deleteTodo: (todoId: number) => void;
  completeTodo: (todoId: number) => void;
  editTodo: (
    todoId: number,
    data: { title: string; description: string },
  ) => Promise<void>;
}
function Home({
  todos,
  addTodos,
  deleteTodo,
  completeTodo,
  editTodo,
}: TodosProps) {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      selectedFilter === "All" ||
      (selectedFilter === "completed" && !!todo.completed) ||
      (selectedFilter === "not completed" && !todo.completed);

    const matchesSearch = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const sortedTodos = [...filteredTodos].sort(
    (a, b) => Number(a.completed) - Number(b.completed),
  );

  return (
    <main className="todo-page">
      <h1>My Todo List</h1>
      <p className="subtitle">Organize your day, one task at a time.</p>

      <TodoForm addTodo={addTodos} />

      <section className="explore-section">
        <div className="search-container">
          <input
            className="search-input"
            type="text"
            aria-label="Search todos"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter">
          <button
            type="button"
            className={
              selectedFilter === "All"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setSelectedFilter("All")}
          >
            All Todos
          </button>

          <button
            type="button"
            className={
              selectedFilter === "completed"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setSelectedFilter("completed")}
            aria-pressed={selectedFilter === "completed"}
          >
            Completed
          </button>

          <button
            type="button"
            className={
              selectedFilter === "not completed"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setSelectedFilter("not completed")}
            aria-pressed={selectedFilter === "not completed"}
          >
            Not completed yet
          </button>
        </div>
      </section>

      <h2>My Tasks</h2>

      {sortedTodos.length === 0 ? (
        <p className="empty-message">
          {todos.length === 0
            ? "No todos yet. Add your first task!"
            : "No matching tasks found."}
        </p>
      ) : (
        <ul className="todo-list">
          {sortedTodos.map((todo) => (
            <TodoItem
              key={todo.todoId}
              todo={todo}
              deleteTodo={deleteTodo}
              completeTodo={completeTodo}
              editTodo={editTodo}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

export default Home;
