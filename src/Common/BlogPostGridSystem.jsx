import Grid from "@mui/material/Grid";
import BlogPostCard from "./BlogPostCard"

function BlogPostGridSystem({ blog_Posts }) {
  return (
    <Grid container spacing={2}>
        {blog_Posts.map(blogPost => (
          <Grid item xs={12} sm={6} md={3} key={blogPost.id}>
            <BlogPostCard id={blogPost.id} imageSrc={blogPost.imageURL} title={blogPost.title} author={blogPost.author} />
          </Grid>
        ))}
      </Grid>
  );
}
export default BlogPostGridSystem;
