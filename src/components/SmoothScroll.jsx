import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

/** One GSAP ticker drives Lenis and ScrollTrigger for the whole page. */
export default function SmoothScroll({ children }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: reducedMotion ? 1 : 0.15,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 1.1,
      anchors: { offset: 96 },
    })
    const syncScrollTrigger = () => ScrollTrigger.update()
    const tick = (time) => lenis.raf(time * 1000)

    lenis.on('scroll', syncScrollTrigger)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reducedMotion])

  return <>{children}</>
}
