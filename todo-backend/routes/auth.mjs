import { Router } from "express";
import User from "../models/User.mjs";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { email = "", password = "" } = req.body;
    if (!email.trim() || !password.trim()) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(409).json({ error: "Email already registered" });

    const user = await User.create({ email: email.toLowerCase().trim(), password: password.trim() });
    return res.status(201).json({ ok: true, id: user._id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to register" });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email = "", password = "" } = req.body;
    if (!email.trim() || !password.trim()) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      password: password.trim(),
    });
    if (!user) return res.status(401).json({ error: "INVALID_CREDENTIALS" });

    // no JWT — just confirm it's valid
    return res.json({ ok: true, email: user.email });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to login" });
  }
});

export default router;
