import { useEffect, useRef } from 'react'

const IMAGE_SRC = `${import.meta.env.BASE_URL}images/portrait.webp`
const clamp01 = (value) => Math.max(0, Math.min(1, value))
const smoothstep = (value) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}

/** ScrollTrigger supplies progress; this canvas draws the crisp portrait and its reversible dust. */
export default function PortraitDissolve({ progressRef, disabled = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !ctx || disabled) return undefined

    const image = new Image()
    image.src = IMAGE_SRC
    const particles = []
    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let disposed = false
    let imageReady = false
    let initialized = false
    let lastProgress = -1
    let idleCallback = 0
    let idleTimeout = 0
    let sourceStep = 3
    let sampleStride = 1
    const fallback = canvas.parentElement?.querySelector('img')

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      lastProgress = -1
    }

    const sampleImage = () => {
      const sampleCanvas = document.createElement('canvas')
      sampleCanvas.width = image.naturalWidth
      sampleCanvas.height = image.naturalHeight
      const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true })
      if (!sampleCtx) throw new Error('Portrait pixel sampling is unavailable')
      sampleCtx.drawImage(image, 0, 0, image.naturalWidth, image.naturalHeight)
      const { data } = sampleCtx.getImageData(0, 0, image.naturalWidth, image.naturalHeight)
      const mobile = window.matchMedia('(max-width: 760px)').matches
      sourceStep = mobile ? 5 : 3
      const samples = []

      for (let y = 0; y < image.naturalHeight; y += sourceStep) {
        for (let x = 0; x < image.naturalWidth; x += sourceStep) {
          const i = (y * image.naturalWidth + x) * 4
          const red = data[i]
          const green = data[i + 1]
          const blue = data[i + 2]
          const alpha = data[i + 3]
          if (alpha < 12 || red + green + blue <= 18) continue

          const nx = x / image.naturalWidth
          const ny = y / image.naturalHeight
          const faceDx = (nx - .5) / .21
          const faceDy = (ny - .37) / .22
          const faceGuard = clamp01(1 - faceDx * faceDx - faceDy * faceDy) * .26
          const edgeDistance = Math.min(nx, 1 - nx, ny, 1 - ny)
          const seed = ((x * 73856093) ^ (y * 19349663)) >>> 0
          samples.push({
            x: nx,
            y: ny,
            alpha: alpha / 255,
            color: `rgb(${red},${green},${blue})`,
            seed,
            edgeDistance,
            faceGuard,
          })
        }
      }

      const maxParticles = mobile ? 2200 : 4800
      sampleStride = Math.max(1, Math.ceil(samples.length / maxParticles))
      for (let i = 0; i < samples.length; i += sampleStride) particles.push(samples[i])
      sampleCanvas.width = 1
      sampleCanvas.height = 1
    }

    const render = () => {
      if (disposed) return
      if (!initialized || !width || !height) { frame = 0; return }
      const progress = disabled ? 0 : clamp01(progressRef.current)
      if (progress === lastProgress) { frame = 0; return }
      lastProgress = progress
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.drawImage(image, 0, 0, width, height)

      if (progress > 0) {
        ctx.globalCompositeOperation = 'destination-out'
        for (const particle of particles) {
          const delay = .08 + Math.min(.5, particle.edgeDistance) * .68 + particle.faceGuard
          const local = smoothstep((progress - delay) / .34)
          if (local <= .015) continue
          ctx.globalAlpha = local * particle.alpha
          const eraseSize = Math.max(1, sourceStep * sampleStride * width / image.naturalWidth * 1.03)
          ctx.fillRect(particle.x * width - eraseSize / 2, particle.y * height - eraseSize / 2, eraseSize, eraseSize)
        }

        ctx.globalCompositeOperation = 'source-over'
        for (const particle of particles) {
          const delay = .08 + Math.min(.5, particle.edgeDistance) * .68 + particle.faceGuard
          const local = smoothstep((progress - delay) / .34)
          if (local <= .015 || local >= .995) continue

          const unit = particle.seed / 4294967295
          const distance = local * (9 + unit * 72)
          const curl = Math.sin(progress * 6 + particle.y * 15 + unit * 8) * local * 2.4
          const outward = (particle.x - .5) * 1.5 + (unit - .5) * .3
          const x = particle.x * width + distance * outward + curl
          const y = particle.y * height - distance * (.78 + unit * .28) + Math.cos(progress * 5 + unit * 9) * local * 1.8
          const life = local < .72 ? smoothstep(local / .72) : 1 - smoothstep((local - .72) / .28)
          const alpha = particle.alpha * life * .82
          if (alpha < .02) continue

          ctx.globalAlpha = alpha
          ctx.fillStyle = unit > .94 ? 'rgba(224,139,99,.48)' : particle.color
          const size = 1 + unit * 1.5
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(local * (unit - .5) * .8)
          ctx.fillRect(-size / 2, -size / 2, size, size)
          ctx.restore()
        }
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      frame = 0
    }

    const requestRender = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const onResize = () => { resize(); requestRender() }
    const resizeObserver = new ResizeObserver(onResize)
    const initialize = () => {
      if (disposed || initialized || !imageReady) return
      try {
        sampleImage()
        resize()
        initialized = true
        canvas.dataset.ready = 'true'
        if (fallback) fallback.style.opacity = '0'
        resizeObserver.observe(canvas)
        render()
      } catch {
        canvas.dataset.failed = 'true'
      }
    }
    const onProgress = () => {
      if (!initialized && imageReady && progressRef.current > 0.01) {
        if (idleCallback) window.cancelIdleCallback?.(idleCallback)
        if (idleTimeout) window.clearTimeout(idleTimeout)
        initialize()
      }
      requestRender()
    }

    const ready = typeof image.decode === 'function'
      ? image.decode()
      : new Promise((resolve, reject) => {
          image.onload = resolve
          image.onerror = reject
        })
    ready.then(() => {
      if (disposed) return
      imageReady = true
      if (progressRef.current > 0.01) initialize()
      else if ('requestIdleCallback' in window) idleCallback = window.requestIdleCallback(initialize, { timeout: 1000 })
      else idleTimeout = window.setTimeout(initialize, 150)
    }).catch(() => {
      canvas.dataset.failed = 'true'
    })

    progressRef.onProgress = onProgress
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      if (idleCallback) window.cancelIdleCallback?.(idleCallback)
      if (idleTimeout) window.clearTimeout(idleTimeout)
      resizeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      if (progressRef.onProgress === onProgress) progressRef.onProgress = null
      if (fallback) fallback.style.opacity = '1'
      image.onload = null
      image.onerror = null
      particles.length = 0
    }
  }, [disabled, progressRef])

  return <canvas className="portrait-particles" ref={canvasRef} aria-hidden="true" />
}
