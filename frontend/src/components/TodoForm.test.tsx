import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoForm from "./TodoForm";

test("adds a new todo", () => {
  // 1. Save the data received from the form
  let newTodo = {
    title: "",
    description: "",
  };

  // 2. Render TodoForm
  render(
    <TodoForm
      addTodo={(data) => {
        newTodo = data;
      }}
    />,
  );

  // 3. Find the inputs
  const titleInput = screen.getByPlaceholderText("Title");
  const descriptionInput = screen.getByPlaceholderText("Description");

  // 4. Enter information
  fireEvent.change(titleInput, {
    target: { value: "Cleaning" },
  });

  fireEvent.change(descriptionInput, {
    target: { value: "Just bedroom" },
  });

  // 5. Click Add
  const addButton = screen.getByRole("button", {
    name: "Add",
  });

  fireEvent.click(addButton);

  // 6. Check the result
  expect(newTodo.title).toBe("Cleaning");
  expect(newTodo.description).toBe("Just bedroom");
});
