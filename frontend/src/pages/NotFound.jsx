import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">404 · Page not found</p>
      <h1>Looks like this page took a different path.</h1>
      <Link to="/" className="text-link"><ArrowLeft size={16} /> Back home</Link>
    </section>
  )
}

export default NotFound
