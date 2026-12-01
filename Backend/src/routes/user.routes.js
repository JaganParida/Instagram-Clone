const express = require("express");
const userController = require("../controllers/user.controller");
const identifyUser = require("../middlewares/auth.middleware");

const userRouter = express.Router();

/**
 * @route POST /api/users/follow/:username
 * @description Follow a user
 * @access Private
 */

userRouter.post(
  "/follow/:username",
  identifyUser,
  userController.followUserController,
);

/**
 * @route POST /api/users/unfollow/:username
 * @description unfollow a user
 * @access Private
 */

userRouter.post(
  "/unfollow/:username",
  identifyUser,
  userController.unfollowUserController,
);

/**
 * @route POST /api/users/status/:username
 * @description follow request update
 * @access Private
 */

userRouter.post(
  "/status/:username",
  identifyUser,
  userController.updateStatusController,
);

module.exports = userRouter;
