import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function PostDetail() {
  const { id } = useParams();
  const [createdPosts] = useLocalStorage("communityhub_custom_posts", []);
  const localPost = createdPosts.find((item) => String(item.id) === String(id));

  const { data, loading, error } = useFetch(
    localPost ? null : `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  const post = localPost || data;

  return (
    <main>
      <Link to="/posts">Back to Posts</Link>

      {!localPost && loading && <p role="status">Loading post...</p>}

      {!localPost && error && (
        <p role="alert">Could not load this post: {error}</p>
      )}

      {post && (
        <article>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </article>
      )}

      {!localPost && !loading && !error && !post && (
        <p>Post not found.</p>
      )}
    </main>
  );
}