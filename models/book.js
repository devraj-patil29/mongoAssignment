const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  lastDayToReturn: Date,
  totalFine: { type: Number, default: 0 }
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: [String],
  totalCopies: Number,
  availableCopies: Number,
  borrowedBy: [userSchema],
  lastUpdatedDate: Date
});

module.exports = mongoose.model('Book', bookSchema);
