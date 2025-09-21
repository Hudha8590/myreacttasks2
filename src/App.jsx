import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
function App() {
  const [blogs, setBlogs] = useState([]);

  return (
    <>
      <Router>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/createblog">Create Blog</Link>
        <Link to="/blogs">Blogs</Link>
      </nav>

      <Routes>
        <Route path="/createblog" element={<CreateBlog blogs={blogs} setBlogs={setBlogs} />} />
        <Route path="/blogs" element={<Blogs blogs={blogs} />} />
        <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} />} />
      </Routes>
    </Router>
    </>
  )
}
function CreateBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBlog = { id: blogs.length + 1, title, body };
    setBlogs([...blogs, newBlog]);
    navigate("/blogs");
  };

  return (
    <div className="p-4">
      <h2>Create a Blog</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2"
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="border p-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}

// 2. Blogs List Page
function Blogs({ blogs }) {
  return (
    <div className="p-4">
      <h2>All Blogs</h2>
      {blogs.length === 0 ? (
        <p>No blogs yet. Create one!</p>
      ) : (
        blogs.map((blog) => (
          <div key={blog.id} className="border-b p-2">
            <Link to={`/blogs/${blog.id}`} className="text-blue-600">
              {blog.title}
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

// 3. Blog Details Page
function BlogDetails({ blogs }) {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <p className="p-4">Blog not found</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p>{blog.body}</p>
    </div>
  );
}



export default App
