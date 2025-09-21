const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Y2E0NGRmYmZlZDM1MmRkMTQ3ZGNjMiIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4MDg2NTQ5LCJleHAiOjE3NTg2OTEzNDl9.J45c-ysgqlASRVTvO5bj7To3s5B3TqGP4NTJX_lk1_o
// Basic home
app.get("/", (req, res) => res.send("Blog API"));

const options = {
  definition: {
    openapi: "3.0.0",
    info: { title: "Blog API", version: "1.0.0" },
  },
  apis: ["./src/routes/*.js"],
};

// Error handler (last)
app.use(errorHandler);

module.exports = app;
