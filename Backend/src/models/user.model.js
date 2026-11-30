const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username already exist"],
    required: [true, "username is required"],
  },
  email: {
    type: String,
    unique: [true, "email already exist"],
    required: [true, "email is required"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
  bio: String,
  profileimg: {
    type: String,
    default:
      "https://ik.imagekit.io/xscpkjvr9/cohort-2-insta-clone-posts/a295300c09304aa23b5c54f190593f3c.jpg",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
