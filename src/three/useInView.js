import { useEffect, useState } from 'react'

// 画面外の3Dは描画を止めて、スマホの電池と発熱を抑える
export default function useInView(ref, margin = '100px') {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return inView
}
