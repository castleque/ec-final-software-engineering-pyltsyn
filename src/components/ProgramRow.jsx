import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown } from 'lucide-react'
import SlideTitle from './SlideTitle.jsx'

// Большой блок направления: картинка с одной стороны, текст с другой.
// Когда до блока долистали, картинка раскрывается на весь блок,
// а текст становится белым или тёмным, смотря какая она
function ProgramRow({ id, en, title, image, lightImage, summary, tags, moreText, planText }) {
  const [open, setOpen] = useState(false)
  const rowRef = useRef(null)

  useEffect(() => {
    // Верх блока поднялся выше 40% экрана — раскрываем, опустился обратно — сворачиваем
    const observer = new IntersectionObserver(
      ([entry]) => setOpen(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: '0px 0px -60% 0px' },
    )
    observer.observe(rowRef.current)
    return () => observer.disconnect()
  }, [])

  const tone = lightImage ? 'on-light' : 'on-dark'

  return (
    <article ref={rowRef} className={`program-row ${open ? `open ${tone}` : ''}`}>
      <div className="program-photo">
        <img src={image} alt="" width="900" height="600" loading="lazy" />
      </div>
      <div className="program-row-text">
        <p className="program-label">{en}</p>
        <h3>{title}</h3>
        <p className="program-summary">{summary}</p>
        <ul className="program-tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="program-actions">
          <Link to={`/programs/${id}`} className="button-blue">
            <SlideTitle>{moreText}</SlideTitle>
          </Link>
          <Link to={`/programs/${id}#plan`} className="program-plan-link">
            {planText} <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProgramRow
