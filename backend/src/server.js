require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb+srv://reddeppareddymasireddy_db_user:Q9PHCQ0K6XIHKVXp@mern-dev-cluster.l8vkjdm.mongodb.net/mern_blog_dev";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to mongodb");
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    console.error("DB connection error", err);
    process.exit(1);
  });
