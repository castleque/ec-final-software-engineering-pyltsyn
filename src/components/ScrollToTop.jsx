import { useEffect, useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Новую страницу показываем с самого верха или с #якоря.
// Когда возвращаются назад, открываем то место, где человек остановился
function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  // Место на странице запоминаем сами, браузеру это отключаем
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    // POP — кнопка «Назад», «Вперёд» или обновление страницы
    const saved = navigationType === 'POP' && sessionStorage.getItem(`scroll:${key}`)

    if (saved) {
      window.scrollTo({ top: Number(saved), behavior: 'instant' })
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    function savePosition() {
      sessionStorage.setItem(`scroll:${key}`, window.scrollY)
    }
    window.addEventListener('scroll', savePosition, { passive: true })
    return () => window.removeEventListener('scroll', savePosition)
  }, [pathname, hash, key, navigationType])

  return null
}

export default ScrollToTop
