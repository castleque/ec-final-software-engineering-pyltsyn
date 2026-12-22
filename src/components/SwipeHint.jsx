import { useEffect } from 'react'

// Белая дымка справа у рядов, которые листают пальцем.
// Пока ряд едет, дымка спрятана. Остановился и дальше есть карточки — появляется снова
function SwipeHint() {
  useEffect(() => {
    let row = null
    let timer = null
    let touching = false

    // Ждём, пока ряд остановится, а палец отпустит экран
    function waitForStop() {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (!row || touching) return
        const left = row.scrollWidth - row.clientWidth - row.scrollLeft
        row.dataset.hint = left > 8 ? 'more' : 'none'
      }, 140)
    }

    function handleScroll(event) {
      if (!event.target.matches?.('.swipe, .semesters')) return
      row = event.target
      row.dataset.hint = 'none'
      waitForStop()
    }

    function handleTouchStart() {
      touching = true
    }

    function handleTouchEnd() {
      touching = false
      waitForStop()
    }

    // true: прокрутка ряда не всплывает, поэтому ловим её на пути вниз
    const options = { capture: true, passive: true }
    document.addEventListener('scroll', handleScroll, options)
    document.addEventListener('touchstart', handleTouchStart, options)
    document.addEventListener('touchend', handleTouchEnd, options)
    document.addEventListener('touchcancel', handleTouchEnd, options)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('scroll', handleScroll, options)
      document.removeEventListener('touchstart', handleTouchStart, options)
      document.removeEventListener('touchend', handleTouchEnd, options)
      document.removeEventListener('touchcancel', handleTouchEnd, options)
    }
  }, [])

  return null
}

export default SwipeHint
