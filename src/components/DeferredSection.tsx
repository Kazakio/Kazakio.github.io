import { ReactNode, Suspense, useEffect, useRef, useState } from 'react'

interface DeferredSectionProps {
  id: string
  minHeight: string
  children: ReactNode
}

export function DeferredSection({ id, minHeight, children }: DeferredSectionProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [ready, setReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    return window.location.hash === `#${id}`
  })

  useEffect(() => {
    if (ready) return

    const triggerNow = () => setReady(true)

    // Mount immediately on anchor click or hash change targeting any section
    const onHash = () => triggerNow()
    const onNavClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]')
      if (link) triggerNow()
    }

    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onNavClick, { passive: true })

    // Mount smoothly as user scrolls near the section
    const el = hostRef.current
    const observer =
      el && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) {
                triggerNow()
                observer?.disconnect()
              }
            },
            { rootMargin: '550px 0px' },
          )
        : null
    if (observer && el) observer.observe(el)

    // Fallback idle mount after initial critical LCP/FCP window
    const timer = window.setTimeout(triggerNow, 2200)

    return () => {
      window.clearTimeout(timer)
      observer?.disconnect()
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onNavClick)
    }
  }, [ready, id])

  if (!ready) {
    return (
      <div
        ref={hostRef}
        id={id}
        className="scroll-mt-28 lg:scroll-mt-20"
        style={{ minHeight }}
        aria-hidden="true"
      />
    )
  }

  return (
    <Suspense
      fallback={
        <div
          id={id}
          className="scroll-mt-28 lg:scroll-mt-20"
          style={{ minHeight }}
          aria-hidden="true"
        />
      }
    >
      {children}
    </Suspense>
  )
}
