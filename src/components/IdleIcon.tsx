import { motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  Box,
  FlaskConical,
  IdCard,
  Megaphone,
  Pin,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { Station } from '../data/stations'

const iconMap: Record<Station['icon'], LucideIcon> = {
  wrench: Wrench,
  box: Box,
  flask: FlaskConical,
  book: BookOpen,
  id: IdCard,
  pin: Pin,
  megaphone: Megaphone,
}

type IdleIconProps = {
  icon: Station['icon']
  className?: string
  size?: number
}

export function IdleIcon({ icon, className = '', size = 28 }: IdleIconProps) {
  const reduce = useReducedMotion()
  const Icon = iconMap[icon]

  return (
    <motion.span
      className={`inline-flex text-copper ${className}`}
      animate={
        reduce
          ? undefined
          : {
              rotate: [0, -8, 6, -4, 0],
              y: [0, -2, 0, -1, 0],
            }
      }
      transition={
        reduce
          ? undefined
          : {
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 1.2,
            }
      }
    >
      <Icon size={size} strokeWidth={2.25} aria-hidden />
    </motion.span>
  )
}
