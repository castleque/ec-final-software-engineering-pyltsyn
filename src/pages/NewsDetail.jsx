import { Link, useParams } from 'react-router'
import { news } from '../data/news.js'
import { useLanguage } from '../i18n/language.js'
import NotFound from './NotFound.jsx'

function NewsDetail() {
  const { text } = useLanguage()
  // id берётся из адреса /news/:id
  const { id } = useParams()
  const found = news.find((newsItem) => newsItem.id === Number(id))

  if (!found) {
    return <NotFound />
  }

  const item = { ...found, ...text.news[found.id] }

  return (
    <article className="article">
      <title>{`${item.title} | ${text.college}`}</title>
      <Link to="/news" className="more">
        {text.newsPage.back}
      </Link>
      <p className="news-meta">
        <span className="tag">{item.category}</span> {item.date}
      </p>
      <h1>{item.title}</h1>
      <img className="article-image" src={item.image} alt="" width="1100" />
      {item.text.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {item.secondImage && (
        <img className="article-image" src={item.secondImage} alt="" width="1100" />
      )}
      {item.link && <a href={item.link}>{text.newsPage.source}</a>}
    </article>
  )
}

export default NewsDetail
