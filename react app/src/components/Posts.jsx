import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useLocalStorage } from "../hooks/useLocalStorage";
import styles from "./Posts.module.css";

export function Posts() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=12"
  );
  const [createdPosts] = useLocalStorage("communityhub_custom_posts", []);
  const [likedIds, setLikedIds] = useLocalStorage("communityhub_liked_posts", []);

  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
    }, 250);

    return () => clearTimeout(timerId);
  }, [searchInput]);

  function toggleLike(postId) {
    setLikedIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  }

  const allPosts = [...createdPosts, ...(data || [])];
  const filteredPosts = allPosts.filter((post) => {
    if (!debouncedQuery) return true;
    return (
      post.title.toLowerCase().includes(debouncedQuery) ||
      post.body.toLowerCase().includes(debouncedQuery)
    );
  });

  return (
    <main className={styles.container}>
      <h1>Posts</h1>

      <label htmlFor="post-search">Search posts</label>
      <input
        id="post-search"
        type="search"
        className={styles.searchInput}
        placeholder="Filter by title or body..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      {loading && <p role="status">Loading posts...</p>}

      {error && (
        <p role="alert">
          Could not load posts: {error}. Please refresh and try again.
        </p>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <p>No posts match your search.</p>
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <ul className={styles.list}>
          {filteredPosts.map((post) => {
            const isLiked = likedIds.includes(post.id);
            return (
              <li key={post.id} className={styles.card}>
                <div>
                  <h2>{post.title}</h2>
                  <p>{post.body}</p>
                </div>

                <div className={styles.actions}>
                  <Link to={`/posts/${post.id}`}>Read post</Link>
                  <button
                    type="button"
                    className={styles.likeBtn}
                    aria-pressed={isLiked}
                    onClick={() => toggleLike(post.id)}
                  >
                    {isLiked ? "Liked" : "Like"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}