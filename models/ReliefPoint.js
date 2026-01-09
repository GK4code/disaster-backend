const mongoose = require("mongoose");

const ReliefPointSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String, // Food, Shelter, Medical
    required: true
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  verified: {
    type: Boolean,
    default: false
  },
  source: {
    type: String // Twitter, NGO, Govt
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("ReliefPoint", ReliefPointSchema);
