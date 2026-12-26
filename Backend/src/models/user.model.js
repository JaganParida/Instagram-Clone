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
    select: false,
  },
  bio: String,
  profileimg: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1795013425863-a0ebb9fd0d79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
