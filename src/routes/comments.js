const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/auth");
const {
  createComment,
  getComments,
  getComment,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");
const { commentCreateValidator } = require("../validators/validators");

router.get("/", auth, getComments); // GET /comments?post_id=...
router.post("/", auth, commentCreateValidator, createComment); // POST /comments
router.get("/:id", auth, getComment); // GET /comments/:id
router.put("/:id", auth, updateComment); // PUT /comments/:id
router.delete("/:id", auth, deleteComment); // DELETE /comments/:id

module.exports = router;
