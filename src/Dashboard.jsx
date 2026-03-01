import { Link } from "react-router-dom";
import BlogPostGridSystem from "./Common/BlogPostGridSystem";
import React, { useState, useEffect } from "react";
import axios from "axios";


///<summary>
///General recap of what is happening in that component:
// When we land on that component/page the http is sent, 
// new values are obtained, react notices the updates in the state and that is the reaction, 
// a reaction against new data and the result to that reaction is the re-rendering of that component 
// and its children and since the child grid component of that parent component consumes that state, 
// it's gonna be re-rendered with the new data
///</summary>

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
