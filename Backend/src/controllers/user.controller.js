const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

const followUserController = async (req, res) => {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  if (followeeUsername == followerUsername) {
    return res.status(400).json({
      message: "You cannot follow yourself",
    });
  }

  const isFolloweeExists = await userModel.findOne({
    username: followeeUsername,
  });

  if (!isFolloweeExists) {
    return res.status(404).json({
      message: "User you are trying to follow does not exists",
    });
  }

  const isAlreadyFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (isAlreadyFollowing) {
    return res.status(200).json({
      message: `you are already following ${followeeUsername}`,
    });
  }

  const followRecord = await followModel.create({
    follower: followerUsername,
    followee: followeeUsername,
    status: "pending",
  });

  res.status(201).json({
    message: `you are now following ${followeeUsername}`,
    follow: followRecord,
  });
};

const unfollowUserController = async (req, res) => {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  const isUnFolloweeExists = await userModel.findOne({
    username: followeeUsername,
  });

  if (!isUnFolloweeExists) {
    return res.status(404).json({
      message: `User you are trying to unfollow does not exist`,
    });
  }

  const isUserFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (!isUserFollowing) {
    return res.status(200).json({
      message: `You are not following ${followeeUsername}`,
    });
  }

  await followModel.findByIdAndDelete(isUserFollowing._id);

  return res.status(200).json({
    message: `You have unfollowed to ${followeeUsername}`,
  });
};

const updateStatusController = async (req, res) => {
  const followeeUsername = req.params.username;
  const followerUsername = req.user.username;
  const statusString = req.query.statusString;

  const allowedStatuses = ["pending", "accepted", "rejected"];
  if (!allowedStatuses.includes(statusString)) {
    return res.status(400).json({
      message: "status can only be pending, accepted or rejected",
    });
  }

  const followeeExist = await userModel.findOne({ username: followeeUsername });
  if (!followeeExist) {
    return res.status(404).json({
      message: "you are trying to check of that user status who does not exist",
    });
  }

  const followRecord = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (!followRecord) {
    return res.status(404).json({
      message: "follow request not found",
    });
  }

  if (followRecord.status == "accepted" || followRecord.status == "rejected") {
    return res.status(200).json({
      message: "you are already updated this request",
    });
  }

  const updateStatus = await followModel.findOneAndUpdate(
    {
      follower: followerUsername,
      followee: followeeUsername,
    },
    { status: statusString },
    { returnDocument: "after", runValidators: true },
  );

  res.status(200).json({
    message: `you ${statusString} ${followeeUsername}`,
    updateStatus,
  });
};

module.exports = {
  followUserController,
  unfollowUserController,
  updateStatusController,
};
