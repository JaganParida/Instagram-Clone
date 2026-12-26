const express = require("express");
const postRouter = express.Router();
const postController = require("../controllers/post.controller");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const identifyUser = require("../middlewares/auth.middleware");

/**
 * @routes POST /api/posts
 * @description Create a new post
 * @access Private
 */
postRouter.post(
  "/",
  upload.single("image"),
  identifyUser,
  postController.createPostController,
);

/**
 * @routes GET /api/posts [protected]
 * @description Get all posts for the authenticated user
 * @access Private
 */
postRouter.get("/", identifyUser, postController.getPostController);

/**
 * @routes GET /api/posts/details/:postid
 * @description Return details about a specific post with the given ID, and check whether the post belongs to the authenticated user
 * @access Private
 */

postRouter.get(
  "/details/:postId",
  identifyUser,
  postController.getPostDetailsController,
);

/**
 * @route POST /api/posts/like/:postId
 * @description like a post with the id provided in the request params
 */

postRouter.post(
  "/like/:postId",
  identifyUser,
  postController.likePostController,
);
/**
 * @route GET /api/posts/feed
 * @description get all the post created in the DB
 * @access private
 */

postRouter.get("/feed", identifyUser, postController.getFeedController);

module.exports = postRouter;
