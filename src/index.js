require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 4000;
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://ramansharma888999_db_user:ak0LsfDEKHAiCKOQ@test-pro-db.a8u2psv.mongodb.net/?retryWrites=true&w=majority&appName=test-pro-db"; //localhost:27017/blog_app';

(async () => {
  await connectDB(MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();
