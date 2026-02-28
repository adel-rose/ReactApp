import EditButton from "./Buttons/EditButton"
import DeleteButton from "./Buttons/DeleteButton"

function BlogPostCard({ id, imageSrc, title, author }){

    

    return(
        <div className="card">
            <img id="blog-post-thumbnail" src={imageSrc}></img>
            <h2 id="blog-post-title">{title}</h2>
            <p id="blog-post-author">{author}</p>
            <EditButton id={id}/>
            <DeleteButton id={id}/>
        </div>
    )
}

export default BlogPostCard