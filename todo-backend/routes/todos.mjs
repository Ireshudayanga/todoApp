import { Router } from "express";
import Todo from "../models/Todo.mjs";

const router = Router();



router.get("/", async (req, res) => {
  try {
    const rawOwner = typeof req.query.owner === "string" ? req.query.owner : "";
    const owner = rawOwner.trim().toLowerCase();

    const filter = owner
      ? { $or: [{ owner }, { owner: null }] } 
      : {};

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});



router.post("/", async (req, res) => {
  try {
    const { text, owner = null } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }
    const normOwner = owner ? String(owner).trim().toLowerCase() : null; // 👈 normalize
    const todo = await Todo.create({ text: text.trim(), owner: normOwner });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: "Failed to create todo" });
  }
});


router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = {};
    if (typeof req.body.text === "string") updates.text = req.body.text.trim();
    if (typeof req.body.done === "boolean") updates.done = req.body.done;

    const updated = await Todo.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) return res.status(404).json({ error: "Todo not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update todo" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Todo not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

export default router;
