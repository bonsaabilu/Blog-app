import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import PostDetails from './pages/PostDetails.jsx'
import NewPost from './pages/NewPost.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.css'

function App() {
  // Posts are kept here so Home, Post Details and the New Post form can all
  // share the same list. Keeping the state here also means a post you create
  // is still there when you move between pages.
  const [posts, setPosts] = useState([])
  const [postsLoaded, setPostsLoaded] = useState(false)

  function handlePostsLoaded(loadedPosts) {
    setPosts(loadedPosts)
    setPostsLoaded(true)
  }

  function addPost(newPost) {
    setPosts((currentPosts) => [newPost, ...currentPosts])
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                posts={posts}
                postsLoaded={postsLoaded}
                onPostsLoaded={handlePostsLoaded}
              />
            }
          />
          <Route path="/posts/:id" element={<PostDetails posts={posts} />} />
          <Route path="/new" element={<NewPost onAddPost={addPost} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>Green Ink Blog &copy; 2026</p>
      </footer>
    </div>
  )
}

export default App
