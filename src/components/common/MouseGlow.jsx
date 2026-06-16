import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// A soft gold glow that trails the cursor. Disabled on touch / coarse pointers.
export default function MouseGlow() {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 80, damping: 25, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 80, damping: 25, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const onMove = (e) => {
      x.set(e.clientX - 300)
      y.set(e.clientY - 300)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[600px] w-[600px] rounded-full opacity-60 blur-[120px] md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(200,161,90,0.16),transparent_60%)]" />
    </motion.div>
  )
}
