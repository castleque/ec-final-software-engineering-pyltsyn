import { Link } from 'react-router'
import { useLanguage } from '../i18n/language.js'
import SlideTitle from '../components/SlideTitle.jsx'

function NotFound() {
  const { text } = useLanguage()

  return (
    <section className="not-found">
      <title>{`${text.notFound.title} | ${text.college}`}</title>
      <h1>{text.notFound.heading}</h1>
      <p className="lead">{text.notFound.text}</p>
      <Link to="/" className="button-blue">
        <SlideTitle>{text.notFound.home}</SlideTitle>
      </Link>
    </section>
  )
}

export default NotFound
