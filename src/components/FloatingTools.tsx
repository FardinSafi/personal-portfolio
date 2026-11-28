import { motion, useReducedMotion } from 'framer-motion'
import { Hammer, Pencil, Ruler, Screwdriver } from 'lucide-react'

const tools = [
  { Icon: Hammer, x: '8%', y: '18%', delay: 0 },
  { Icon: Screwdriver, x: '88%', y: '22%', delay: 0.4 },
  { Icon: Ruler, x: '12%', y: '78%', delay: 0.8 },
  { Icon: Pencil, x: '90%', y: '70%', delay: 1.1 },
]

export function FloatingTools() {
  const reduce = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {tools.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-ink/15"
          style={{ left: x, top: y }}
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -10, 0, 6, 0],
                  rotate: [0, 12, -8, 4, 0],
                }
          }
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          }}
        >
          <Icon size={36} strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  )
}
