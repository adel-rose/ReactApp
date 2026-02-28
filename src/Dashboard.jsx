import { Link } from "react-router-dom";
import BlogPostGridSystem from "./Common/BlogPostGridSystem";
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [blogPosts, setBlogPost] = useState([]);

  useEffect(() => {
    axios
      .get("https://localhost:44353/api/blog") // your API endpoint
      .then((response) => {
        setBlogPost(response.data.data); // store data in state
      })
      .catch((error) => {});
  }, []);

  return (
    <div className="main-container">
      <h2 className="main-title">Adel's Blog</h2>

      <div className="grid-container">
        <div>
          <Link to="/blog/create" className="btn btn-add">
            Create Blog Post
          </Link>
        </div>

        
      </div>
      <BlogPostGridSystem blog_Posts={blogPosts} />
    </div>
    
  );
}
