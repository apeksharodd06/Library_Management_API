const Book = require("../models/Book");

exports.addBook = async (req, res) => {
  try {
    const { title, author, category, isbn,availableCopies } = req.body;
    let book = await Book.findOne({ isbn });
    if (book) return res.status(400).json({ msg: "Book already exists" });

    book = new Book({ title, author, category, isbn, availableCopies });
    await book.save();
    res.status(201).json({
      msg:"Book added successfully",
      book:book
        })

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ msg: "Book not found" });
    
     res.status(201).json({
      msg:"Book updated successfully",
      book:book
        })
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.json({ msg: "Book deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
