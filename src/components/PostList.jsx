import PostCard from './PostCard.jsx'
import './PostList.css'

function PostList({ posts }) {
  if (posts.length === 0) {
    return <p className="post-list-empty">No posts to show yet.</p>
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

export default PostList
