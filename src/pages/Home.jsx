import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import PostList from '../components/PostList.jsx'
import { getAuthorName } from '../utils/authors.js'
import { getPostContent } from '../utils/postContent.js'
import './Home.css'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

function Home({ posts, postsLoaded, onPostsLoaded }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(!postsLoaded)
  const [error, setError] = useState('')

  // When the form sends us back here it passes a success message in the
  // navigation state, which we show as a confirmation banner.
  const location = useLocation()
  const successMessage = location.state?.message

  async function fetchPosts() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(POSTS_URL)

      if (!response.ok) {
        throw new Error('Request failed')
      }

      const data = await response.json()

      // Only keep the first 12 posts. We also add an author name and swap the
      // API's placeholder text for meaningful English content.
      const firstTwelve = data.slice(0, 12).map((post) => {
        const content = getPostContent(post.id)

        return {
          ...post,
          title: content ? content.title : post.title,
          body: content ? content.body : post.body,
          author: getAuthorName(post.userId),
        }
      })

      onPostsLoaded(firstTwelve)
    } catch (requestError) {
      setError('Sorry, we could not load the posts. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Fetch the posts the first time Home is opened. The postsLoaded flag stops
  // us from fetching again when the user comes back to Home later.
  useEffect(() => {
    if (!postsLoaded) {
      fetchPosts()
    }
  }, [postsLoaded])

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="home">
      <section className="home-hero">
        <h1>Latest Posts</h1>
        <p>Thoughts, tutorials and notes from the CSEC community.</p>
      </section>

      {successMessage && <p className="success-banner">{successMessage}</p>}

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {loading && <p className="status-message">Loading posts...</p>}

      {!loading && error && (
        <div className="status-message error">
          <p>{error}</p>
          <button type="button" className="retry-button" onClick={fetchPosts}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <p className="status-message">
          {posts.length === 0
            ? 'No posts available right now.'
            : 'No posts match your search.'}
        </p>
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  )
}

export default Home
