import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found">
      <p className="not-found-code">404</p>
      <h1>Page Not Found</h1>
      <p>
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link className="not-found-button" to="/">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
