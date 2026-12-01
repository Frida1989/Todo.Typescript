const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function connectDatabase() {
  try {
    const database = await open({
      filename: process.env.DB_PATH || "./todo.db",
      driver: sqlite3.Database,
    });

    await database.run(`
            CREATE TABLE IF NOT EXISTS todo (
                todoId INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                completed INTEGER NOT NULL DEFAULT 0

            )
        `);

    console.log("Connected to database");

    return database;
  } catch (err) {
    console.error(
      "Error connecting to the database or creating the table",
      err.message,
    );

    throw err;
  }
}

module.exports = connectDatabase;
