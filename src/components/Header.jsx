import { motion } from 'framer-motion'
import {
  TOURNAMENT_BADGE,
  TOURNAMENT_SUBTITLE,
  TOURNAMENT_TITLE,
} from '../data/tournamentMeta.js'

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center px-4 pt-10"
    >
      <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-ember/40 bg-carbon/70 px-5 py-2 text-xs uppercase tracking-[0.4em] text-ember">
        <span className="h-2 w-2 rounded-full bg-ember shadow-glow" />
        {TOURNAMENT_BADGE}
      </div>
      <h1 className="mt-6 text-4xl md:text-5xl font-display uppercase tracking-[0.2em] text-frost">
        {TOURNAMENT_TITLE}
      </h1>
      <p className="mt-3 text-base md:text-lg text-frost/70">
        {TOURNAMENT_SUBTITLE}
      </p>
    </motion.header>
  )
}
