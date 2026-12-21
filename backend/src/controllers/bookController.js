import mongoose from "mongoose";
import Book from "../models/Book.js";

const validId = id => mongoose.isValidObjectId(id);

export async function listBooks(req, res, next) {
  try {
    const search = (req.query.search || "").trim();
    const filter = search ? { $or: [
      { title: { $regex: search, $options: "i" } },
      { author: { $regex: search, $options: "i" } },
      { isbn: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } }
    ] } : {};
    res.json(await Book.find(filter).sort({ createdAt: -1 }));
  } catch (error) { next(error); }
}

export async function getBook(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid book ID." });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found." });
    res.json(book);
  } catch (error) { next(error); }
}

export async function createBook(req, res, next) {
  try {
    if (!req.body.title?.trim() || !req.body.author?.trim()) {
      return res.status(400).json({ message: "Title and author are required." });
    }
    res.status(201).json(await Book.create(req.body));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A book with this ISBN already exists." });
    next(error);
  }
}

export async function updateBook(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid book ID." });
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: "Book not found." });
    res.json(book);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A book with this ISBN already exists." });
    next(error);
  }
}

export async function deleteBook(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid book ID." });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found." });
    res.json({ message: "Book deleted successfully." });
  } catch (error) { next(error); }
}
