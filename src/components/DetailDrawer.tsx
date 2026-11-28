import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

type DetailDrawerProps = {
  open: boolean
  onClose: () => void
  title: string
  meta?: string
  children: React.ReactNode
}

export function DetailDrawer({ open, onClose, title, meta, children }: DetailDrawerProps) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close overlay"
            className="absolute inset-0 bg-ink/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col border-2 border-ink bg-paper shadow-[6px_6px_0_#1a1612]"
            initial={reduce ? false : { y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-ink/15 bg-bench px-5 py-4 text-paper">
              <div>
                <p className="tape-label mb-2 !bg-safety !text-ink">{meta ?? 'Detail'}</p>
                <h2 id="drawer-title" className="font-display text-xl leading-tight sm:text-2xl">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="border-2 border-paper/40 p-2 text-paper transition hover:border-safety hover:text-safety"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-5 text-sm leading-relaxed text-ink sm:text-base">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
