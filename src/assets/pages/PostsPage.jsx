import { Link } from "react-router-dom";
import Posts from "../../library/Posts";

export default function PostsPage() {

    const postsList = Posts.map( post => 
        <div key={post.id}>
            <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
        </div>
    )

    return (
        <>
            <h1>Lorem Ipsum</h1>
            {postsList}
        </>
    )
}