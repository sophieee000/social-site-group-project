import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddPost() {
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !text) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Post added successfully!");

    setUsername("");
    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <textarea
          placeholder="Post text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <br /><br />

        <button type="submit">Add Post</button>
      </form>
    </div>
  );
}

export default AddPost;
