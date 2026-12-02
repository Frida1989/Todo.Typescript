import { useState } from "react";
import type { Todo } from "../services/todoApi";

interface TodoItemProps {
  todo: Todo;
  deleteTodo: (todoId: number) => void;
  completeTodo: (todoId: number) => void;
  editTodo: (
    todoId: number,
    data: { title: string; description: string },
  ) => Promise<void>;
}

function TodoItem({ todo, deleteTodo, completeTodo, editTodo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editError, setEditError] = useState("");

  function startEditing() {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditError("");
    setIsEditing(true);
  }

  async function handleSaveEdit() {
    if (!editTitle.trim()) {
      setEditError("Please enter a title.");
      return;
    }

    try {
      await editTodo(todo.todoId, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });

      setEditError("");
      setIsEditing(false);
    } catch {
      setEditError("Could not save changes.");
    }
  }

  function handleCancelEdit() {
    setEditError("");
    setIsEditing(false);
  }

  return (
    <li className="todo-item">
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            aria-label="Edit title"
          />

          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            aria-label="Edit description"
          />

          {editError && <p role="alert">{editError}</p>}

          <button type="button" onClick={handleSaveEdit}>
            Save
          </button>

          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <input
            type="checkbox"
            checked={Boolean(todo.completed)}
            onChange={() => completeTodo(todo.todoId)}
          />

          <div className="todo-content">
            <h2 className={todo.completed ? "completed" : "not-completed"}>
              {todo.title}
            </h2>
            {!todo.completed && <p>{todo.description}</p>}
          </div>

          <button
            className="button edit-button"
            type="button"
            onClick={startEditing}
          >
            Edit
          </button>

          <button onClick={() => deleteTodo(todo.todoId)}>X</button>
        </>
      )}
    </li>
  );
}

export default TodoItem;
