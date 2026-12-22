import { Link } from 'react-router'
import { useLanguage } from '../i18n/language.js'

function NotFound() {
  const { text } = useLanguage()

  return (
    <section className="not-found">
      <title>{`${text.notFound.title} | ${text.college}`}</title>
      <h1>{text.notFound.heading}</h1>
      <p className="lead">{text.notFound.text}</p>
      <Link to="/" className="button-blue">
        {text.notFound.home}
      </Link>
    </section>
  )
}

export default NotFound
