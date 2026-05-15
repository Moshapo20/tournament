import { Bracket } from 'react-brackets'
import MatchCard from './MatchCard.jsx'

export default function BracketView({
  rounds,
  teams,
  onScoreChange,
  onSave,
  onReset,
  onToggleLive,
  errors,
  isAdmin
}) {
  return (
    <div className="bracket-scroll">
      <div className="min-w-[1100px]">
        <Bracket
          rounds={rounds}
          renderSeedComponent={({ seed }) => {
            const match = seed.data
            const home = teams.find((team) => team.id === match.homeId)
            const away = teams.find((team) => team.id === match.awayId)

            return (
              <MatchCard
                match={match}
                home={home}
                away={away}
                onScoreChange={onScoreChange}
                onSave={onSave}
                onReset={onReset}
                onToggleLive={onToggleLive}
                error={errors?.[match.id]}
                isAdmin={isAdmin}
              />
            )
          }}
        />
      </div>
    </div>
  )
}
