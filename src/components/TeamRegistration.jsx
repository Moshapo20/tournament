import { AnimatePresence, motion } from 'framer-motion'

export default function TeamRegistration({
  teams,
  onTeamChange,
  onLogoChange,
  seedPreview,
  showHeader = true,
}) {
  return (
    <div className="glass-panel rounded-2xl p-5 shadow-glowSoft">
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg uppercase tracking-[0.2em]">Player Registration</h2>
            <p className="text-sm text-frost/60">Enter all 16 players/clubs before kick-off.</p>
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-ember">Top 16</div>
        </div>
      )}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <AnimatePresence>
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-ember/20 bg-carbon/70 p-3"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-frost/50">
                <span>Seed {index + 1}</span>
                <span className="text-ember/70">Slot</span>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                <input
                  type="text"
                  value={team.name}
                  onChange={(event) => onTeamChange(team.id, event.target.value)}
                  placeholder="Player / Club name"
                  className="w-full rounded-lg border border-frost/10 bg-ink/60 px-3 py-2 text-sm text-frost outline-none transition focus:border-ember"
                />
                <input
                  type="url"
                  value={team.logo}
                  onChange={(event) => onLogoChange(team.id, event.target.value)}
                  placeholder="Logo URL (optional)"
                  className="w-full rounded-lg border border-frost/10 bg-ink/60 px-3 py-2 text-sm text-frost/70 outline-none transition focus:border-ember"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {seedPreview && (
        <div className="mt-6 rounded-xl border border-ember/30 bg-ink/60 p-4">
          <div className="text-xs uppercase tracking-[0.3em] text-ember">Shuffle Preview</div>
          <div className="mt-3 grid gap-2 text-sm text-frost/80 md:grid-cols-2">
            {seedPreview.map((pair, index) => (
              <div key={`preview-${index}`} className="flex items-center justify-between">
                <span>{pair[0]?.name || 'TBD'}</span>
                <span className="text-ember/70">vs</span>
                <span>{pair[1]?.name || 'TBD'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
