import { useEffect, useState } from 'react'

// Types a word, pauses, deletes it, then moves to the next one.
// Pass a STABLE array (defined outside the component).
export default function useTypewriter(words, { typeSpeed = 80, deleteSpeed = 45, pause = 1400 } = {}) {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[index % words.length]
    let timer

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((n) => n + 1)
    } else {
      timer = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      )
    }
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, reduce, typeSpeed, deleteSpeed, pause])

  // Visitors who prefer reduced motion just see the first word, no animation.
  return reduce ? words[0] : text
}