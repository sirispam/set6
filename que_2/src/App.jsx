import React, { Component, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const title = "My Blog App";

// Class Component
class BlogPost extends Component {
  state = { likes: 0 };

  render() {
    return (
      <div className="post">
        <h3>{this.props.title}</h3>
        <p>{this.props.content}</p>
        <button onClick={() =>
          this.setState({ likes: this.state.likes + 1 })
        }>
          Like ({this.state.likes})
        </button>
      </div>
    );
  }
}

// Functional Component
function BlogList({ posts }) {
  return posts.map((p) => (
    <BlogPost key={p.id} title={p.title} content={p.content} />
  ));
}

// Stateless Component
function Footer() {
  return <footer>Copyright 2026 My Blog</footer>;
}

function App() {
  const [posts, setPosts] = useState([
    { id: 1, title: "React", content: "React is a JS library." },
    { id: 2, title: "JSX", content: "JSX is HTML-like syntax." }
  ]);

  const [newTitle, setNewTitle] = useState("");

  const addPost = () => {
    if (!newTitle.trim()) return;

    setPosts([...posts, {
      id: Date.now(),
      title: newTitle,
      content: "New blog post"
    }]);

    setNewTitle("");
  };

  return (
    <BrowserRouter>
      <header>
        <h1>{title}</h1>
        <p>{`Welcome to ${title}`}</p>
        <nav>
          <Link to="/">Home</Link>{" "}
          <Link to="/blogs">Blogs</Link>{" "}
          <Link to="/create">Create Post</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<h2 style={{ color: "navy" }}>Home Page</h2>} />

        <Route path="/blogs" element={<BlogList posts={posts} />} />

        <Route path="/create" element={
          <div>
            <h2>Create Post</h2>
            <input
              value={newTitle}
              placeholder="Enter title"
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <button onClick={addPost}>Add Post</button>
          </div>
        } />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
