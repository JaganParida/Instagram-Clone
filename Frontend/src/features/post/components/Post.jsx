const Post = ({ user, post, loading, handleLike }) => {
  return (
    <div className="post">
      <div className="user">
        <div className="img-wrapper">
          <img src={user.profileimg} alt="user_profileImg" />
        </div>

        <p>{user.username}</p>
      </div>
      <img src={post.imgUrl} alt="post_image" />
      <div className="icons">
        <div className="left">
          <i
            onClick={() => handleLike(post._id)}
            className={post.isLiked ? "ri-heart-3-fill" : "ri-heart-3-line"}
          ></i>

          <i className="ri-chat-3-line"></i>
          <i className="ri-send-ins-fill"></i>
        </div>
        <div className="right">
          <i className="ri-bookmark-line"></i>
        </div>
      </div>
      <div className="bottom">
        <p className="caption">{post.caption}</p>
      </div>
    </div>
  );
};

export default Post;
