import express from "express";
import Password from "../models/Password.js";
import auth from "../middleware/auth.js";
import { encrypt, decrypt } from "../utils/encryption.js";

const router = express.Router();

// GET all passwords (only for logged-in user)
router.get("/", auth, async (req, res) => {
  try {
    const data = await Password.find({ userId: req.user.id });

    const decryptedData = data.map(p => ({
      _id: p._id,
      site: p.site || "",
      username: p.username || "",
      password: decrypt(p.password)
    }));

    res.json(decryptedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SAVE password
router.post("/", auth, async (req, res) => {
  try {
    const { site, username, password } = req.body;

    const newPassword = new Password({
      userId: req.user.id,
      site,
      username,
      password: encrypt(password)
    });

    await newPassword.save();
    res.json(newPassword);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE password
router.put("/:id", auth, async (req, res) => {
  try {
    const { site, username, password } = req.body;
    const encrypted = encrypt(password);

    const updatedPass = await Password.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { site, username, password: encrypted },
      { new: true }
    );

    const result = {
      ...updatedPass.toObject(),
      password: decrypt(updatedPass.password)
    };

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE password
router.delete("/:id", auth, async (req, res) => {
  try {
    await Password.deleteOne({
      _id: req.params.id,
      userId: req.user.id
    });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
