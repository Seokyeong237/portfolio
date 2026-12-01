import { useEffect, useRef } from 'react'
import { initSplash } from '../lib/splashBackground'
import { useTheme } from '../ThemeContext'

export default function FluidCanvas() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cleanup
    try {
      cleanup = initSplash(canvas)
    } catch (e) {
      console.warn('FluidCanvas: WebGL init failed', e)
    }
    return () => { if (cleanup) cleanup() }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="splash-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        // #080808 inverts to ~#f7f7f7 in light mode (matches --bg)
        backgroundColor: '#080808',
        // Light mode: invert the dark canvas -> light bg with dark smoke.
        // No transition — animating invert() flashes through a washed-out mid-state.
        filter: theme === 'light' ? 'invert(1) hue-rotate(180deg)' : 'none',
        // Soften the smoke in light mode (body bg matches, so only the trails fade).
        opacity: theme === 'light' ? 0.45 : 1,
      }}
    />
  )
}
