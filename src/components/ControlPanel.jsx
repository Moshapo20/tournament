import { motion } from 'framer-motion'

export default function ControlPanel({
  onGenerate,
  onReshuffle,
  onReset,
  canGenerate,
  hasBracket,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-panel glow-border flex flex-wrap items-center justify-between gap-4 rounded-2xl px-4 py-4"
    >
      <div className="text-sm text-frost/70">
        {hasBracket ? 'Tournament live' : 'Register teams and generate the bracket'}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReshuffle}
          disabled={hasBracket}
          className="rounded-full border border-ember/40 px-4 py-2 text-sm uppercase tracking-wider text-frost/80 transition hover:border-ember hover:text-frost disabled:opacity-40"
        >
          Reshuffle Teams
        </button>
        <button
          type="button"
          onClick={onGenerate}
          disabled={!canGenerate}
          className="rounded-full bg-ember px-5 py-2 text-sm uppercase tracking-wider text-frost shadow-glow transition disabled:opacity-40"
        >
          Generate Bracket
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-frost/20 px-4 py-2 text-sm uppercase tracking-wider text-frost/70 transition hover:border-frost/50 hover:text-frost"
        >
          Reset Tournament
        </button>
      </div>
    </motion.div>
  )
}
