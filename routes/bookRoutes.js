const express = require("express");
const router = express.Router();
const { addBook, updateBook, deleteBook, getAllBooks, getBook } = require("../controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/addbooks", addBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
router.get("/getall", getAllBooks);
router.get("/:id", getBook);

module.exports = router;
