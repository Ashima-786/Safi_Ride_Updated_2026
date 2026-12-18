const express = require("express");
const Guardian = require("../models/Guardian");

const router = express.Router();

// GET all guardians
router.get("/", async (req, res) => {
  try {
    const guardians = await Guardian.find().sort({ createdAt: -1 });
    res.status(200).json(guardians);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch guardians", error: error.message });
  }
});

// ADD guardian
router.post("/", async (req, res) => {
  try {
    const { name, relationship, phone, email } = req.body;

    if (!name || !relationship || !phone) {
      return res.status(400).json({ message: "Name, relationship and phone are required" });
    }

    const guardian = await Guardian.create({
      name,
      relationship,
      phone,
      email: email || "",
      verified: false,
      isActive: true,
    });

    res.status(201).json(guardian);
  } catch (error) {
    res.status(500).json({ message: "Failed to add guardian", error: error.message });
  }
});

// UPDATE guardian
router.put("/:id", async (req, res) => {
  try {
    const guardian = await Guardian.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!guardian) {
      return res.status(404).json({ message: "Guardian not found" });
    }

    res.status(200).json(guardian);
  } catch (error) {
    res.status(500).json({ message: "Failed to update guardian", error: error.message });
  }
});

// DELETE guardian
router.delete("/:id", async (req, res) => {
  try {
    const guardian = await Guardian.findByIdAndDelete(req.params.id);

    if (!guardian) {
      return res.status(404).json({ message: "Guardian not found" });
    }

    res.status(200).json({ message: "Guardian deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete guardian", error: error.message });
  }
});

module.exports = router;