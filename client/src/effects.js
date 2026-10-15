// effects.js — feeds pointer/scroll data to the CSS effects in index.css.
// Usage (main.jsx):  import { initEffects } from './effects'; initEffects()
// Plain JS, no dependencies. Returns a cleanup function.

export function initEffects() {
  if (typeof window === 'undefined') return () => {}
  const root = document.documentElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const off = []
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)) }

  // Mouse glow position (.mouse-glow)
  if (fine && !reduce) {
    let raf = 0, x = 0, y = 0
    on(window, 'pointermove', e => {
      x = e.clientX; y = e.clientY
      if (!raf) raf = requestAnimationFrame(() => {
        root.style.setProperty('--cursor-x', x + 'px')
        root.style.setProperty('--cursor-y', y + 'px')
        raf = 0
      })
    }, { passive: true })
  }

  // Magnetic (.magnetic) and 3D tilt (.card-3d), via event delegation
  if (fine && !reduce) {
    let mag = null, tilt = null
    const resetMag = el => { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px') }
    const resetTilt = el => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
    on(document, 'pointermove', e => {
      const m = e.target.closest?.('.magnetic'), t = e.target.closest?.('.card-3d')
      if (mag && mag !== m) resetMag(mag)
      if (tilt && tilt !== t) resetTilt(tilt)
      mag = m; tilt = t
      if (m) {
        const r = m.getBoundingClientRect(), s = parseFloat(m.dataset.strength) || 0.3
        m.style.setProperty('--tx', (e.clientX - r.left - r.width / 2) * s + 'px')
        m.style.setProperty('--ty', (e.clientY - r.top - r.height / 2) * s + 'px')
      }
      if (t) {
        const r = t.getBoundingClientRect(), max = parseFloat(t.dataset.tilt) || 8
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
        t.style.setProperty('--ry', (px - 0.5) * 2 * max + 'deg')
        t.style.setProperty('--rx', (0.5 - py) * 2 * max + 'deg')
        t.style.setProperty('--mx', px * 100 + '%')
        t.style.setProperty('--my', py * 100 + '%')
      }
    }, { passive: true })
    on(document, 'pointerleave', () => { if (mag) resetMag(mag); if (tilt) resetTilt(tilt) })
  }

  // Fallbacks for browsers without scroll-driven animations
  if (!CSS.supports('animation-timeline: scroll()')) {
    const update = () => {
      const max = root.scrollHeight - root.clientHeight
      root.style.setProperty('--scroll', max > 0 ? root.scrollTop / max : 0)
    }
    update(); on(window, 'scroll', update, { passive: true }); on(window, 'resize', update)
  }
  if (!CSS.supports('animation-timeline: view()')) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target) }
    }), { threshold: 0.15 })
    const scan = () => document.querySelectorAll('.reveal-on-scroll:not(.is-visible)').forEach(el => io.observe(el))
    scan()
    const mo = new MutationObserver(scan) // pick up elements React renders later
    mo.observe(document.body, { childList: true, subtree: true })
    off.push(() => { io.disconnect(); mo.disconnect() })
  }

  return () => off.forEach(f => f())
}
