import './About.css'

function About() {
  return (
    <div className="about">
      <h1>About This Blog</h1>

      <p>
        Green Ink is a small blog application built as part of the CSEC
        Development Bootcamp. It lets you browse a collection of posts, search
        them by title, read the full content of any post, and publish your own.
      </p>

      <h2>Main Features</h2>
      <ul>
        <li>Browse a list of blog posts loaded from an API.</li>
        <li>Search posts by their title as you type.</li>
        <li>Read the full content of a single post.</li>
        <li>Publish a new post with a title, author, category and content.</li>
        <li>Clear loading, error and empty states while posts are fetched.</li>
      </ul>

      <h2>Technologies Used</h2>
      <ul>
        <li>React with functional components and hooks.</li>
        <li>React Router for client-side navigation.</li>
        <li>The Fetch API to load posts from JSONPlaceholder.</li>
        <li>Plain CSS for a clean, responsive design.</li>
      </ul>
    </div>
  )
}

export default About
