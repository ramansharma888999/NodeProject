const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/auth");
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const { postCreateValidator } = require("../validators/validators");

router.get("/", auth, getPosts); // GET /posts
router.post("/", auth, postCreateValidator, createPost); // POST /posts (auth)
router.get("/:id", auth, getPost); // GET /posts/:id
router.put("/:id", auth, updatePost); // PUT /posts/:id (auth & ownership inside controller)
router.delete("/:id", auth, deletePost); // DELETE /posts/:id (auth & ownership)
module.exports = router;
