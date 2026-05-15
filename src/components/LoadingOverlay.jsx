import { motion } from 'framer-motion'

export default function LoadingOverlay({ isVisible }) {
  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-ember border-t-transparent" />
        <p className="text-xs uppercase tracking-[0.4em] text-frost/70">Loading bracket</p>
      </div>
    </motion.div>
  )
}
