import { useEffect } from "react";
import Post from "../components/Post";
import "../style/feed.scss";
import { usePost } from "../hooks/usePost";
import Nav from "../../shared/components/Nav";

const Feed = () => {
  const { loading, feed, handleGetFeed, handleLike } = usePost();
  useEffect(() => {
    handleGetFeed();
  }, []);

  if (loading || !feed) {
    return (
      <main>
        <h1>Feed is Loading...</h1>
      </main>
    );
  }
  return (
    <main className="feed-page">
      <Nav />
      <div className="feed">
        <div className="posts">
          {feed.map((post, idx) => {
            return (
              <Post
                key={idx}
                user={post.user}
                post={post}
                loading={loading}
                handleLike={handleLike}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Feed;
