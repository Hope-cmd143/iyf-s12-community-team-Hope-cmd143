import { Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { About } from "./pages/About";
import { CreatePost } from "./pages/CreatePost";
import { Home } from "./pages/Home";
import { PostDetail } from "./pages/PostDetail";
import { Posts } from "./components/Posts";

export function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;