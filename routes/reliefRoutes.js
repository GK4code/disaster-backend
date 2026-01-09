const express = require("express");
const router = express.Router();
const ReliefPoint = require("../models/ReliefPoint");
const analyzePost = require("../services/aiFilter");

// GET all relief points
router.get("/", async (req, res) => {
  const points = await ReliefPoint.find();
  res.json(points);
});

// POST a social media post
router.post("/social", async (req, res) => {
  const { text, latitude, longitude, source } = req.body;

  const analysis = analyzePost(text);

  if (!analysis.isHelpful) {
    return res.json({ message: "Post ignored (not helpful)" });
  }

  const point = new ReliefPoint({
    name: text,
    type: analysis.type,
    latitude,
    longitude,
    verified: source === "Govt" || source === "NGO",
    source
  });

  await point.save();
  res.json({ message: "Helpful post saved" });
});

module.exports = router;
