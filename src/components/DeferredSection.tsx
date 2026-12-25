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
    return Boolean(window.location.hash && window.location.hash !== '#overview')
  })

  useEffect(() => {
    if (ready) return

    const triggerNow = () => setReady(true)

    window.addEventListener('hashchange', triggerNow)
    window.addEventListener('kazaki:mount-all', triggerNow)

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

    // Idle mount after initial critical LCP/FCP window
    const timer = window.setTimeout(triggerNow, 2200)

    return () => {
      window.clearTimeout(timer)
      observer?.disconnect()
      window.removeEventListener('hashchange', triggerNow)
      window.removeEventListener('kazaki:mount-all', triggerNow)
    }
  }, [ready, id])

  if (!ready) {
    return (
      <div
        ref={hostRef}
        id={id}
        data-deferred-placeholder="true"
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
          data-deferred-placeholder="true"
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
