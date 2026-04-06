import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

function CountUpNumber({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const [displayValue, setDisplayValue] = useState(0)

  const match = value.match(/^(\D*)(\d+)(.*)$/)
  const prefix = match?.[1] ?? ''
  const target = Number(match?.[2] ?? 0)
  const suffix = match?.[3] ?? ''

  useEffect(() => {
    if (!isInView || target === 0) {
      return
    }

    const duration = 1400
    const stepTime = 16
    const steps = Math.max(1, Math.round(duration / stepTime))
    let currentStep = 0

    const timer = window.setInterval(() => {
      currentStep += 1
      const progress = currentStep / steps
      const eased = 1 - (1 - progress) * (1 - progress)
      const nextValue = Math.round(target * eased)

      setDisplayValue(nextValue)

      if (currentStep >= steps) {
        window.clearInterval(timer)
        setDisplayValue(target)
      }
    }, stepTime)

    return () => window.clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

export default CountUpNumber
