const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const likeModel = require("../models/like.model");

const imgagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

/**
 * POST /api/posts
 */
const createPostController = async (req, res) => {
  const file = await imgagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "insta-clone-posts",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    message: "POST created successfully",
    post,
  });
};

/**
 * GET /api/posts [protected]
 */
const getPostController = async (req, res) => {
  const userId = req.user.id;
  const posts = await postModel.find({ user: userId });

  res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
};

/**
 * GET /api/posts/details/:postid
 * -return an detail about specific post with the id, also check whether the post belongs to the user that the request come from
 */

const getPostDetailsController = async (req, res) => {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found with the id",
    });
  }

  const isValidUser = post.user.toString() === userId;
  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden Content",
    });
  }

  res.status(200).json({
    message: "post details fetched successfully",
    post,
  });
};

const likePostController = async (req, res) => {
  const username = req.user.username;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const existingLike = await likeModel.findOne({
    post: postId,
    user: username,
  });

  if (existingLike) {
    await likeModel.findByIdAndDelete(existingLike._id);

    return res.status(200).json({
      message: `You dislike this post ${postId}`,
    });
  }

  const like = await likeModel.create({
    post: postId,
    user: username,
  });

  res.status(200).json({
    message: "You like this post",
    like,
  });
};

const getFeedController = async (req, res) => {
  const user = req.user;
  const posts = await Promise.all(
    (await postModel.find({}).sort({ _id: -1 }).populate("user").lean()).map(
      async (post) => {
        const isLiked = await likeModel.findOne({
          user: user.username,
          post: post._id,
        });
        post.isLiked = Boolean(isLiked);
        return post;
      },
    ),
  );
  res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
};

module.exports = {
  createPostController,
  getPostController,
  getPostDetailsController,
  likePostController,
  getFeedController,
};
