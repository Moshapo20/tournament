import { motion } from 'framer-motion'

const statusStyles = {
  upcoming: 'bg-frost/10 text-frost/60',
  live: 'bg-ember text-frost shadow-glow',
  finished: 'bg-frost/80 text-ink',
}

export default function MatchCard({
  match,
  home,
  away,
  onScoreChange,
  onSave,
  onReset,
  onToggleLive,
  error,
  isAdmin
}) {
  const isFinished = match.status === 'finished'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="match-card"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-frost/50">
        <span>Match</span>
        <span className={`status-pill ${statusStyles[match.status]}`}>{match.status}</span>
      </div>
      <div className="mt-4 space-y-3">
        {[{ team: home, side: 'home' }, { team: away, side: 'away' }].map(({ team, side }) => {
          const isWinner = match.winnerId && match.winnerId === team?.id
          return (
            <div
              key={`${match.id}-${side}`}
              className={`flex items-center justify-between gap-3 rounded-xl border border-frost/10 bg-ink/60 px-3 py-2 ${
                isWinner ? 'winner-glow' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                {team?.logo ? (
                  <img
                    src={team.logo}
                    alt=""
                    className="h-8 w-8 rounded-full border border-ember/40 object-cover"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full border border-ember/30 bg-ember/20" />
                )}
                <span className="text-sm text-frost/80 whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px]">
                  {team?.name || 'TBD'}
                </span>
              </div>
              {isAdmin ? (
                <input
                  type="number"
                  min="0"
                  value={side === 'home' ? match.homeScore : match.awayScore}
                  onChange={(event) =>
                    onScoreChange(match.id, side, event.target.value)
                  }
                  className="w-12 md:w-16 rounded-lg border border-frost/20 bg-carbon/80 px-2 py-1 text-center text-lg md:text-sm text-frost outline-none focus:border-ember"
                />
              ) : (
                <div className="w-12 text-center text-lg md:text-xl font-bold text-frost">
                  {side === 'home' ? match.homeScore || '-' : match.awayScore || '-'}
                </div>
              )}
            </div>
          )
        })}
      </div>
      {error && isAdmin && <p className="mt-3 text-xs text-ember">{error}</p>}
      
      {isAdmin && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onToggleLive(match.id)}
            disabled={isFinished}
            className="rounded-full border border-ember/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-frost/70 transition hover:text-frost disabled:opacity-40"
          >
            {match.status === 'live' ? 'Pause' : 'Set Live'}
          </button>
          <button
            type="button"
            onClick={() => onSave(match.id)}
            className="rounded-full bg-ember px-3 py-1 text-xs uppercase tracking-[0.2em] text-frost shadow-glow"
          >
            Save Result
          </button>
          <button
            type="button"
            onClick={() => onReset(match.id)}
            className="rounded-full border border-frost/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-frost/60 hover:text-frost"
          >
            Reset
          </button>
        </div>
      )}
      
      {match.updatedAt && (
        <p className="mt-3 text-xs text-frost/40">Updated: {match.updatedAt}</p>
      )}
    </motion.div>
  )
}
