import { ReactNode, useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delayMs?: number
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [shown, setShown] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (shown) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 },
    )

    observer.observe(el)

    // Safety fallback so fast anchor jumps never stay hidden
    const fallback = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 120) {
        setShown(true)
      }
    }, 450)

    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [shown])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(14px)',
        transition: `opacity 540ms var(--ease-editorial) ${delayMs}ms, transform 540ms var(--ease-editorial) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  )
}
