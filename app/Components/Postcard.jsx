import { useState } from "react";
import { FaHeart } from "react-icons/fa";

function PostCard({ username, text, likes }) {
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

  return (
    <div style={styles.card}>
      <h3>{username}</h3>
      <p>{text}</p>

      <div style={styles.likeSection}>
        <FaHeart
          onClick={handleLike}
          style={{ cursor: "pointer", color: "red" }}
        />
        <span>{likeCount}</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px"
  },
  likeSection: {
    display: "flex",
    gap: "10px",
    alignItems: "center"
  }
};

export default PostCard;
