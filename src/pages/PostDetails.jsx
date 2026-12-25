import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getAuthorName } from '../utils/authors.js'
import { getPostContent } from '../utils/postContent.js'
import './PostDetails.css'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

function PostDetails({ posts }) {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Posts created in the form only live in our own state, so we display
    // one of those directly instead of asking the API for it.
    const localPost = posts.find((item) => String(item.id) === id)

    if (localPost) {
      setPost(localPost)
      setError('')
      setLoading(false)
      return
    }

    async function loadPost() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`${POSTS_URL}/${id}`)

        if (!response.ok) {
          throw new Error('Post not found')
        }

        const data = await response.json()
        const content = getPostContent(data.id)

        setPost({
          ...data,
          title: content ? content.title : data.title,
          body: content ? content.body : data.body,
          author: getAuthorName(data.userId),
        })
      } catch (requestError) {
        setPost(null)
        setError('We could not find this post. It may have been removed.')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [id, posts])

  if (loading) {
    return <p className="status-message">Loading post...</p>
  }

  if (error) {
    return (
      <div className="post-details">
        <Link className="back-link" to="/">
          &larr; Back to Home
        </Link>
        <p className="status-message error">{error}</p>
      </div>
    )
  }

  return (
    <article className="post-details">
      <Link className="back-link" to="/">
        &larr; Back to Home
      </Link>

      <h1 className="post-details-title">{post.title}</h1>
      <p className="post-details-author">By {post.author}</p>
      <p className="post-details-body">{post.body}</p>
    </article>
  )
}

export default PostDetails
