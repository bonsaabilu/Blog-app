import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './NewPost.css'

const CATEGORIES = [
  'Technology',
  'Web Development',
  'Career',
  'Tutorials',
  'Opinion',
]

function NewPost({ onAddPost }) {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    content: '',
  })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function validate() {
    const newErrors = {}
    const title = formData.title.trim()
    const author = formData.author.trim()
    const content = formData.content.trim()

    if (!title) {
      newErrors.title = 'Post title is required.'
    } else if (title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters.'
    }

    if (!author) {
      newErrors.author = 'Author name is required.'
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category.'
    }

    if (!content) {
      newErrors.content = 'Post content is required.'
    } else if (content.length < 20) {
      newErrors.content = 'Content must be at least 20 characters.'
    }

    return newErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    const newPost = {
      id: Date.now(),
      title: formData.title.trim(),
      author: formData.author.trim(),
      category: formData.category,
      body: formData.content.trim(),
    }

    onAddPost(newPost)
    navigate('/', { state: { message: 'Your post was published successfully!' } })
  }

  return (
    <div className="new-post">
      <h1>Write a New Post</h1>
      <p className="new-post-subtitle">
        Share your thoughts with the CSEC community.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">Post Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter a clear title"
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="author">Author Name</label>
          <input
            id="author"
            name="author"
            type="text"
            value={formData.author}
            onChange={handleChange}
            placeholder="Your name"
          />
          {errors.author && <span className="field-error">{errors.author}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="content">Post Content</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your post here (at least 20 characters)"
          />
          {errors.content && (
            <span className="field-error">{errors.content}</span>
          )}
        </div>

        <button type="submit" className="submit-button">
          Publish Post
        </button>
      </form>
    </div>
  )
}

export default NewPost
