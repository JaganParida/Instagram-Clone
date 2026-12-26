const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

const registerController = async (req, res) => {
  const { username, email, password, bio, profileimg } = req.body;

  const isUserExistBy = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExistBy) {
    return res.status(409).json({
      message:
        "user already exists" +
        " " +
        (isUserExistBy.email == email
          ? "with this email"
          : "with this username"),
    });
  }

  // const hash = crypto.createHash("sha256").update(password).digest("hex");
  const hash = await bcrypt.hash(password, 12);

  const user = await userModel.create({
    username,
    email,
    bio,
    profileimg,
    password: hash,
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImg: user.profileimg,
    },
  });
};

const loginController = async (req, res) => {
  const { username, email, password } = req.body;

  const user = await userModel
    .findOne({
      $or: [{ username: username }, { email: email }],
    })
    .select("+password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "password invalid",
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User loggedin succesfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileimg: user.profileimg,
    },
  });
};

const getMeController = async (req, res) => {
  const userId = req.user.id;

  const user = await userModel.findById(userId);
  res.status(200).json({
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileimg,
    },
  });
};

module.exports = { registerController, loginController, getMeController };
