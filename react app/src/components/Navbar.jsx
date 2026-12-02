import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/create">Create Post</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}