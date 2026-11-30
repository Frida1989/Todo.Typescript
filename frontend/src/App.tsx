import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import TodoForm from "./components/TodoForm";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
// Import API functions
import {
  fetchTodos,
  createTodo,
  deleteTodoApi,
  updateTodoApi,
} from "./services/todoApi";
import type { Todo, NewTodo } from "./services/todoApi";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const getAllTodos = async () => {
      try {
        const data = await fetchTodos();
        setTodos(data);
      } catch (error) {
        console.log("Error fetching todos:", error);
        setError("Could not load todos.");
      }

      setLoading(false);
    };

    getAllTodos();
  }, []);

  async function addTodo(data: NewTodo) {
    try {
      const newTodo = await createTodo(data);
      setTodos([...todos, newTodo]);
    } catch (error) {
      console.error("Could not add Todo:", error);
      setError("Could not add Todo.");
    }
  }
  async function deleteTodo(todoId: number) {
    try {
      await deleteTodoApi(todoId);

      const newTodos = todos.filter((todo) => todo.todoId !== todoId);
      setTodos(newTodos);
    } catch (error) {
      console.error("Could not delete Todo:", error);
      setError("Could not delete Todo.");
    }
  }
  // async function editTodo({ todoId, updatedData }: EditTodoInput) {
  //   try {
  //     const updatedTodo = await updateTodoApi(todoId, updatedData);

  //     setTodos(
  //       todos.map((todo) => (todo.todoId === todoId ? updatedTodo : todo)),
  //     );
  //   } catch (error) {
  //     console.error("Could not edit Todo:", error);
  //   }
  // }
  async function completeTodo(todoId: number) {
    const todo = todos.find((todo) => todo.todoId === todoId);

    if (!todo) return;

    try {
      const updatedCompleted = !todo.completed;

      await updateTodoApi(todoId, {
        completed: updatedCompleted,
      });

      const updatedTodos = todos.map((item) => {
        if (item.todoId === todoId) {
          return {
            ...item,
            completed: updatedCompleted,
          };
        }

        return item;
      });

      setTodos(updatedTodos);
    } catch (error) {
      console.error("Could not update Todo:", error);
      setError("Could not update Todo.");
    }
  }

  if (loading) {
    return <p>Loading todos...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            todos={todos}
            addTodos={addTodo}
            deleteTodo={deleteTodo}
            completeTodo={completeTodo}
          />
        }
      />

      <Route path="*" element={<ErrorPage />} />

      <Route path="/todos/new" element={<TodoForm addTodo={addTodo} />} />
    </Routes>
  );
}

export default App;
