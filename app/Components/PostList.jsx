import PostCard from "./Postcard";

function PostList({ posts }) {
  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          username={post.username}
          text={post.text}
          likes={post.likes}
        />
      ))}
    </div>
  );
}

export default PostList;
