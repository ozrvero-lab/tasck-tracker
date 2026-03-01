const pool = require("../../config/db");

exports.findAll = async () => {
  const result = await pool.query(
    "SELECT * FROM tasks ORDER BY id DESC"
  );
  return result.rows;
};

exports.create = async (text) => {
  const result = await pool.query(
    "INSERT INTO tasks (text) VALUES ($1) RETURNING *",
    [text]
  );
  return result.rows[0];
};

exports.remove = async (id) => {
  await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
};