const Book = require('../models/book');

const updateFines = async (req, res) => {
  const today = new Date();
  const books = await Book.find();

  for (const book of books) {
    let updated = false;

    for (const user of book.borrowedBy) {
      if (user.lastDayToReturn < today) {
        const daysLate = Math.floor((today - user.lastDayToReturn) / (1000 * 60 * 60 * 24));
        user.totalFine = daysLate * 10;
        updated = true;
      }
    }

    if (updated) await book.save();
  }

  res.json({ message: "Fines updated successfully" });
};

module.exports = { updateFines };
