import { motion } from 'framer-motion'

export default function ChampionBanner({ champion }) {
  if (!champion) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel glow-border mt-6 flex flex-col items-center gap-4 rounded-2xl p-6 text-center"
    >
      <motion.div
        animate={{ rotate: [0, 4, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-ember"
      >
        <svg width="56" height="56" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M5 3h2v2a5 5 0 004 4.9V3h2v6.9A5 5 0 0017 5V3h2v2a7 7 0 01-6 6.92V15h3v2H8v-2h3v-3.08A7 7 0 015 5V3z" />
        </svg>
      </motion.div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-frost/60">Champion</p>
        <h3 className="mt-2 text-2xl font-display uppercase tracking-[0.2em] text-frost">
          {champion.name}
        </h3>
      </div>
    </motion.div>
  )
}
