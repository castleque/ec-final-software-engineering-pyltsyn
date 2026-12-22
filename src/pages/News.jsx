import NewsCard from '../components/NewsCard.jsx'
import { news } from '../data/news.js'
import { useLanguage } from '../i18n/language.js'

function News() {
  const { text } = useLanguage()
  const { newsPage } = text
  const translated = news.map((item) => ({ ...item, ...text.news[item.id] }))

  return (
    <>
      <title>{`${newsPage.menuTitle} | ${text.college}`}</title>
      <h1>{newsPage.title}</h1>
      <div className="cards">
        {translated.map((item, index) => (
          <NewsCard
            key={item.id}
            id={item.id}
            date={item.date}
            category={item.category}
            title={item.title}
            short={item.short}
            image={item.image}
            featured={index === 0}
          />
        ))}
      </div>
    </>
  )
}

export default News
