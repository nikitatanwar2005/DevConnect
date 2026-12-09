import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function Button({ children, to, href, secondary = false, className = '', ...props }) {
  const classes = `button ${secondary ? 'button--secondary' : ''} ${className}`.trim()
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button
