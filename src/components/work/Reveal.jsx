import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/utils.js'

export function Reveal({ children, className, delay = 0, variant = 'rise' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(variant === 'clip' ? 'reveal-clip' : 'reveal', className)}
    >
      {children}
    </div>
  )
}

