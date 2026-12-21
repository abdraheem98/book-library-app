import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  author: { type: String, required: true, trim: true, maxlength: 120 },
  isbn: { type: String, trim: true, unique: true, sparse: true },
  category: { type: String, trim: true, default: "General" },
  publishedYear: { type: Number, min: 0, max: 2100 },
  copies: { type: Number, min: 0, default: 1 },
  availableCopies: { type: Number, min: 0, default: 1 },
  description: { type: String, trim: true, maxlength: 2000, default: "" }
}, { timestamps: true });

bookSchema.pre("validate", function () {
  if (this.availableCopies > this.copies) {
    this.invalidate("availableCopies", "Available copies cannot exceed total copies.");
  }
});

export default mongoose.model("Book", bookSchema);
