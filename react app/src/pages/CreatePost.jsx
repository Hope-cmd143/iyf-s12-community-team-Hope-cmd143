import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [createdPosts, setCreatedPosts] = useLocalStorage(
    "communityhub_custom_posts",
    []
  );
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newPost = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      isLocal: true,
    };

    setCreatedPosts([newPost, ...createdPosts]);
    navigate("/posts");
  }

  return (
    <main>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="post-title">Title</label>
          <input
            id="post-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="post-body">Body</label>
          <textarea
            id="post-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </div>

        <button type="submit">Publish Post</button>
      </form>
    </main>
  );
}