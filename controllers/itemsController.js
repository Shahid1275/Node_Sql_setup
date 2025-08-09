import pool from "../config/db.js";

// GET all items
export const getItems = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM items");
    console.log("📦 All Items:", result.rows);
    res.json(result.rows);
  } catch (err) {
    console.error("❌ GET error:", err);
    res.status(500).json({ error: "Database error" });
  }
};

// ADD new item
export const addItem = async (req, res) => {
  const { column1, column2 } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO items (column1, column2) VALUES ($1, $2) RETURNING *",
      [column1, column2]
    );
    console.log("✅ Item Added:", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ POST error:", err);
    res.status(500).json({ error: "Database error" });
  }
};

// DELETE item
export const deleteItem = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM items WHERE id = $1", [id]);
    console.log(`🗑️ Item Deleted: ID ${id}`);
    res.json({ message: "Item deleted" });
  } catch (err) {
    console.error("❌ DELETE error:", err);
    res.status(500).json({ error: "Database error" });
  }
};
