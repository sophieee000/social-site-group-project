import { useState } from "react";
import PostList from "../Components/PostList";
import initialPosts from "../Data/posts";

function Home() {
  const [posts] = useState(initialPosts);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Social Feed</h2>
      <PostList posts={posts} />
    </div>
  );
}

export default Home;
