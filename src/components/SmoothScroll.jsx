import { useEffect } from 'react'
import 'lenis/dist/lenis.css'
import { useReducedMotion } from 'framer-motion'

/** One GSAP ticker drives Lenis and ScrollTrigger for the whole page. */
export default function SmoothScroll({ children }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    let cancelled = false
    let lenis
    let gsap
    let tick
    let syncScrollTrigger

    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(([lenisModule, gsapModule, scrollTriggerModule]) => {
      if (cancelled) return
      const Lenis = lenisModule.default
      gsap = gsapModule.default
      const { ScrollTrigger } = scrollTriggerModule
      gsap.registerPlugin(ScrollTrigger)
      lenis = new Lenis({
        autoRaf: false,
        lerp: reducedMotion ? 1 : 0.15,
        smoothWheel: !reducedMotion,
        wheelMultiplier: 1.1,
        anchors: { offset: 96 },
      })
      syncScrollTrigger = () => ScrollTrigger.update()
      tick = (time) => lenis.raf(time * 1000)

      lenis.on('scroll', syncScrollTrigger)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      if (!lenis || !gsap) return
      gsap.ticker.remove(tick)
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reducedMotion])

  return <>{children}</>
}
