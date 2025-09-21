const { validationResult } = require("express-validator");
const Post = require("../models/Post");
const Comment = require("../models/Comment");

const createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { title, content } = req.body;
  try {
    const post = new Post({ title, content, author: req.user.id });
    await post.save();
    return res.status(201).json({
      success: true,
      message: `Post created successfully`,
      data: post,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const getPosts = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const posts = await Post.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    // res.json(posts);
    return res.status(200).json({
      success: true,
      message: `data fetched successfully`,
      data: posts,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "username email"
    );
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comments = await Comment.find({ post: post._id }).populate(
      "author",
      "username"
    );
    // res.json({ post, comments });
    return res.status(200).json({
      success: true,
      message: `data fetched successfully`,
      data: { post, comments },
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const updatePost = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // only admin can update
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can update",
        success: false,
        data: null,
      });
    }

    const { title, content } = req.body;
    post.title = title ?? post.title;
    post.content = content ?? post.content;
    post.updatedAt = Date.now();
    await post.save();
    return res.status(200).json({
      success: true,
      message: "Post updated successfully",
      data: post,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can delete",
        success: false,
        data: null,
      });
    }

    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();
    return res.status(200).json({
      success: true,
      message: "post deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

module.exports = { createPost, getPosts, getPost, updatePost, deletePost };
