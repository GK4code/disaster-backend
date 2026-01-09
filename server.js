require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const reliefRoutes = require("./routes/reliefRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is working");
});

// API routes
app.use("/api/relief", reliefRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
