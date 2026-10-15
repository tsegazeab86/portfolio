import { useEffect, useState } from 'react'

export default function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!enabled) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean)
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [ids, enabled])

  return active
}
