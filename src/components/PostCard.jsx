import { Link } from 'react-router-dom'
import './PostCard.css'

function PostCard({ post }) {
  const shortDescription =
    post.body.length > 120 ? `${post.body.slice(0, 120).trim()}...` : post.body

  return (
    <article className="post-card">
      <h2 className="post-card-title">{post.title}</h2>

      <p className="post-card-description">{shortDescription}</p>

      <div className="post-card-footer">
        <span className="post-card-author">By {post.author}</span>
        <Link className="post-card-link" to={`/posts/${post.id}`}>
          Read More &rarr;
        </Link>
      </div>
    </article>
  )
}

export default PostCard
