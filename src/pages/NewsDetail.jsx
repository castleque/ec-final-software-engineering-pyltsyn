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

      {/* С фото: на компьютере оно слева, текст справа. Без фото — просто текст */}
      <div className={item.image ? 'article-columns with-photos' : 'article-columns'}>
        {item.image && (
          <div className="article-photos">
            <img src={item.image} alt="" />
            {item.secondImage && <img src={item.secondImage} alt="" />}
          </div>
        )}
        <div className="article-text">
          {item.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {item.link && <a href={item.link}>{text.newsPage.source}</a>}
        </div>
      </div>
    </article>
  )
}

export default NewsDetail
