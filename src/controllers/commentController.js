const { validationResult } = require("express-validator");
const Comment = require("../models/Comment");
const Post = require("../models/Post");

const createComment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { post: postId, content } = req.body;

  try {
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = new Comment({ post: postId, content, author: req.user.id });
    await comment.save();
    return res.status(201).json({
      success: true,
      message: "Comment created successfully",
      data: comment,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const getComments = async (req, res) => {
  const { post_id, page = 1, limit = 10 } = req.query;
  try {
    const filter = post_id ? { post: post_id } : {};
    const comments = await Comment.find(filter)
      .populate("author", "username")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    return res.status(200).json({
      success: true,
      message: "Comment fetched successfully",
      data: comments,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const getComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate(
      "author",
      "username"
    );
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    return res.status(200).json({
      success: true,
      message: "Comment fetched successfully",
      data: comment,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can update the comment",
        success: false,
        data: null,
      });
    }

    comment.content = req.body.content ?? comment.content;
    await comment.save();
    return res.status(200).json({
      success: true,
      message: "comment updated successfully",
      data: comment,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can delete the comment",
        success: false,
        data: null,
      });
    }

    await comment.deleteOne();
    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Server error", success: false, data: null });
  }
};

module.exports = {
  createComment,
  getComments,
  getComment,
  updateComment,
  deleteComment,
};
