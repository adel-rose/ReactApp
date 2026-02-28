import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Toast, { showSuccess, showError } from "./Toast";
import { useParams } from "react-router-dom";

export default function CreateBlog() {
    
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [blogPost, setBlogPost] = useState({
    title: "",
    content: "",
    author: "",
    image: "",
    category: "",
  });

  // Event handler to set parts of the blogPost state as the data is entered in the fields
  const handleFormInput = (event) => {
    setBlogPost({ ...blogPost, [event.target.name]: event.target.value });
  };

  var blogPostCreateResponse = null;

  const handleFormSubmission = (event) => {
    event.preventDefault();

    const formData = new FormData();

    // Append text fields
    formData.append("title", blogPost.title);
    formData.append("content", blogPost.content);
    formData.append("author", blogPost.author);
    formData.append("category", blogPost.category);

    // Append file
    formData.append("image", selectedFile); // selectedFile = e.target.files[0]

    setIsLoading(true);

    axios
      .post("https://localhost:44353/api/blog/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((response) => {
        setIsLoading(false);
        showSuccess("Blog post created successfully!");

        console.log(response);

        navigate("/");
      });
  };

  return (
    <div className="main-container">
      <h2 className="main-title">Get creative</h2>

      <div className="create-form-container">
        <form onSubmit={handleFormSubmission}>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            onChange={handleFormInput}
          />

          <label htmlFor="content">Content</label>
          <textarea id="content" name="content" onChange={handleFormInput} />

          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            onChange={handleFormInput}
          />

          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            name="category"
            onChange={handleFormInput}
          />

          <div className="file-upload-container">
            <label htmlFor="image" className="file-label">
              Choose an image
            </label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />
            {selectedFile && (
              <span className="file-name">{selectedFile.name}</span>
            )}
          </div>

          <input
            type="submit"
            value={isLoading ? "Uploading..." : "Create"}
            className="btn btn-add"
            disabled={isLoading}
          />
        </form>
      </div>
      <Toast />
    </div>
  );
}
