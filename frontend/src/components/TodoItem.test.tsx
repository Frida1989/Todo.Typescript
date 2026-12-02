import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoItem from "./TodoItem";

test("deletes the correct todo", () => {
  const todo = {
    todoId: 1,
    title: "Buy milk",
    description: "From ICA",
    completed: false,
  };

  let deletedId = 0;

  render(
    <TodoItem
      todo={todo}
      deleteTodo={(id) => {
        deletedId = id;
      }}
      completeTodo={() => {}}
      editTodo={async () => {}}
    />,
  );

  const deleteButton = screen.getByRole("button", { name: "X" });

  fireEvent.click(deleteButton);

  expect(deletedId).toBe(1);
});

test("Complete the checkbox", () => {
  // 1. Create a test Todo
  const todo = {
    todoId: 1,
    title: "Cleaning",
    description: "Just bedroom",
    completed: false,
  };

  // 2. Save the ID when completeTodo is called
  let completedTodoId = 0;

  // 3. Render TodoItem
  render(
    <TodoItem
      todo={todo}
      deleteTodo={() => {}}
      completeTodo={(id) => {
        completedTodoId = id;
      }}
      editTodo={async () => {}}
    />,
  );

  // 4. Find the checkbox
  const checkbox = screen.getByRole("checkbox");

  // 5. Click the checkbox
  fireEvent.click(checkbox);

  // 6. Check if the correct ID was passed
  expect(completedTodoId).toBe(1);
});
