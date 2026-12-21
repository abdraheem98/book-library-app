import { Router } from "express";
import { createBook, deleteBook, getBook, listBooks, updateBook } from "../controllers/bookController.js";
const router = Router();
router.get("/", listBooks);
router.get("/:id", getBook);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
export default router;
