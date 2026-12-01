import { useEffect, useState } from 'react'

// Types and deletes through a list of words on a loop. Static (first word) under reduced-motion.
export default function Typewriter({ words, className, typingSpeed = 85, deleteSpeed = 40, pause = 1800 }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduced) return
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      if (words.length === 1) return // single phrase: type once and stop
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((v) => (v + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
      }, deleting ? deleteSpeed : typingSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typingSpeed, deleteSpeed, pause, reduced])

  return (
    <span className={className}>
      {reduced ? words[0] : text}
      {!reduced && (
        <span className="inline-block w-[2px] h-[0.9em] bg-accent align-middle ml-1 animate-pulse" aria-hidden="true" />
      )}
    </span>
  )
}
