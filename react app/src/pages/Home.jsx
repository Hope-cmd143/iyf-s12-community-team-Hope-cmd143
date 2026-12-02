import { Link } from "react-router-dom";

export function Home() {
  return (
    <main>
      <h1>Welcome to CommunityHub</h1>
      <p>Browse community posts, read full discussions, or share something new.</p>
      <Link to="/posts">View All Posts</Link>
    </main>
  );
}