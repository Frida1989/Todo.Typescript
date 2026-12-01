const express = require("express");
const cors = require("cors");
const connectDatabase = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

async function startServer() {
  try {
    const db = await connectDatabase();
    app.get("/", (req, res) => {
      res.send("Todo Backend is running!");
    });
    app.get("/api/todos", async (req, res) => {
      try {
        const todos = await db.all("SELECT * FROM todo");

        const formattedTodos = todos.map((todo) => ({
          ...todo,
          completed: Boolean(todo.completed),
        }));

        res.json(formattedTodos);
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Could not load todos" });
      }
    });

    app.get("/api/todos/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const todos = await db.get("SELECT * FROM todo WHERE todoId = ?", id);
        res.json(todos);
      } catch (error) {
        console.log(`Something went wrong: ${error}`);
        res.status(error.status || 500).json({ message: error.message });
      }
    });

    app.post("/api/todos", async (req, res) => {
      try {
        // 1. Get data from the frontend
        const { title, description } = req.body;

        // 2. Validate the input
        if (typeof title !== "string" || !title.trim()) {
          return res.status(400).json({
            error: "Please enter a todo title.",
          });
        }

        // 3. Save the new Todo in SQLite
        const newDescription =
          typeof description === "string" ? description.trim() : "";
        const result = await db.run(
          "INSERT INTO todo (title, description) VALUES (?, ?)",
          [title.trim(), newDescription],
        );

        // 4. Send the created Todo back to the frontend
        res.status(201).json({
          todoId: result.lastID,
          title: title.trim(),
          description: newDescription,
          completed: false,
        });
      } catch (error) {
        console.error("Could not create Todo:", error);

        res.status(500).json({
          error: "Could not create Todo",
        });
      }
    });

    app.put("/api/todos/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const { title, description, completed } = req.body;
        const todo = await db.get("SELECT * FROM todo WHERE todoId = ?", [id]);

        if (!todo) {
          return res.status(404).json({
            error: "Todo not found",
          });
        }

        // Use old values if frontend didn't send new ones
        const newTitle = title ?? todo.title;
        const newDescription = description ?? todo.description;
        const newCompleted = completed ?? Boolean(todo.completed);

        // Update Todo in SQLite
        await db.run(
          `UPDATE todo
       SET title = ?, description = ?, completed = ?
       WHERE todoId = ?`,
          [newTitle, newDescription, newCompleted ? 1 : 0, id],
        );

        // Send updated Todo to frontend
        res.json({
          todoId: Number(id),
          title: newTitle,
          description: newDescription,
          completed: Boolean(newCompleted),
        });
      } catch (error) {
        console.error("Could not update Todo:", error);

        res.status(500).json({
          error: "Could not update Todo",
        });
      }
    });

    app.delete("/api/todos/:id", async (req, res) => {
      try {
        const result = await db.run("DELETE FROM todo WHERE todoId = ?", [
          req.params.id,
        ]);

        if (result.changes === 0) {
          return res.status(404).json({
            error: "Todo not found",
          });
        }

        res.json({ message: "Todo deleted" });
      } catch (error) {
        res.status(500).json({
          error: "Could not delete todo",
        });
      }
    });

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
}

startServer();
