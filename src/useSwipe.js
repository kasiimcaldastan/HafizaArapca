import { useEffect, useRef } from 'react'

// Sağa kaydırma (dx > 0) = ileri, sola kaydırma (dx < 0) = geri.
// Ok tuşları aynı yönde eşlenir: → ileri, ← geri.
export default function useSwipe(onSwipeLeft, onSwipeRight) {
  const leftRef = useRef(onSwipeLeft)
  const rightRef = useRef(onSwipeRight)
  leftRef.current = onSwipeLeft
  rightRef.current = onSwipeRight

  useEffect(() => {
    let startX = null
    let startY = null

    const onStart = (e) => {
      startX = e.clientX
      startY = e.clientY
    }
    const onEnd = (e) => {
      if (startX === null) return
      const dx = e.clientX - startX
      const dy = e.clientY - startY
      startX = null
      startY = null
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
      if (dx > 0) rightRef.current()
      else leftRef.current()
    }

    window.addEventListener('pointerdown', onStart)
    window.addEventListener('pointerup', onEnd)
    return () => {
      window.removeEventListener('pointerdown', onStart)
      window.removeEventListener('pointerup', onEnd)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') rightRef.current()
      if (e.key === 'ArrowLeft') leftRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
