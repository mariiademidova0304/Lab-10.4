import { useParams } from "react-router-dom"
import Posts from "../../library/Posts";

export default function PostPage() {
    const { postSlug } = useParams();

    const currentPost = Posts.find(post => post.slug === postSlug);

    return(
        <div>
            <h1>{currentPost.title}</h1>
            <p>{currentPost.content}</p>
        </div>

    )
}