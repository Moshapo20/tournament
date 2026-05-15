import { useMemo, useState } from 'react'
import Header from '../components/Header.jsx'
import ControlPanel from '../components/ControlPanel.jsx'
import TeamRegistration from '../components/TeamRegistration.jsx'
import BracketView from '../components/BracketView.jsx'
import ChampionBanner from '../components/ChampionBanner.jsx'
import LoadingOverlay from '../components/LoadingOverlay.jsx'
import useTournamentStorage from '../hooks/useTournamentStorage.js'
import {
  advanceWinner,
  buildBracketFromTeams,
  buildSeedRounds,
  clearDependentMatches,
  getChampionId,
  createEmptyTournament
} from '../utils/tournament.js'
import { shuffleArray } from '../utils/shuffle.js'
import { useSearchParams } from 'react-router-dom'

const RESULT_ERROR = 'Scores must be set and cannot end in a tie.'

export default function Home() {
  const [state, setState, resetState, isStorageLoading, syncToCloud] = useTournamentStorage()
  const [errors, setErrors] = useState({})
  const [isProcessing, setIsProcessing] = useState(false)
  const [searchParams] = useSearchParams()
  
  const isAdmin = searchParams.get('admin') === 'true'
  const isLoading = isStorageLoading || isProcessing

  const { teams, rounds, isGenerated, seedPreview, championId } = state

  const bracketRounds = useMemo(() => buildSeedRounds(rounds, teams), [rounds, teams])
  const champion = teams.find((team) => team.id === championId)

  const canGenerate =
    !isGenerated && teams.every((team) => team.name.trim().length > 0)

  const updateTeam = (teamId, updates) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((team) =>
        team.id === teamId ? { ...team, ...updates } : team,
      ),
    }))
  }

  const handleReshuffle = () => {
    const preview = shuffleArray(teams)
    setState((prev) => ({
      ...prev,
      teams: preview,
      seedPreview: preview,
    }))

    setErrors((prev) => ({ ...prev, preview: null }))
  }

  const handleGenerate = () => {
    if (!canGenerate) {
      setErrors((prev) => ({ ...prev, preview: 'Please enter all 16 players.' }))
      return
    }

    setIsProcessing(true)
    const previewOrder = seedPreview || shuffleArray(teams)

    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        rounds: buildBracketFromTeams(prev.teams, previewOrder),
        isGenerated: true,
        seedPreview: null,
        championId: null,
        startedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      }))
      setErrors({})
      setIsProcessing(false)
    }, 800)
  }

  const handleScoreChange = (matchId, side, value) => {
    setState((prev) => {
      const nextRounds = prev.rounds.map((round) => ({
        ...round,
        matches: round.matches.map((match) => ({ ...match })),
      }))

      nextRounds.forEach((round) => {
        round.matches.forEach((match) => {
          if (match.id === matchId) {
            if (side === 'home') {
              match.homeScore = value
            } else {
              match.awayScore = value
            }
          }
        })
      })

      return { ...prev, rounds: nextRounds }
    })
  }

  const handleToggleLive = (matchId) => {
    setState((prev) => {
      const nextRounds = prev.rounds.map((round) => ({
        ...round,
        matches: round.matches.map((match) => ({ ...match })),
      }))

      nextRounds.forEach((round) => {
        round.matches.forEach((match) => {
          if (match.id === matchId && match.status !== 'finished') {
            match.status = match.status === 'live' ? 'upcoming' : 'live'
            match.updatedAt = new Date().toLocaleString()
          }
        })
      })

      return { ...prev, rounds: nextRounds }
    })
  }

  const handleSave = (matchId) => {
    setState((prev) => {
      let roundIndex = 0
      let matchIndex = 0
      let targetMatch = null

      prev.rounds.forEach((round, rIndex) => {
        round.matches.forEach((match, mIndex) => {
          if (match.id === matchId) {
            roundIndex = rIndex
            matchIndex = mIndex
            targetMatch = match
          }
        })
      })

      if (!targetMatch) return prev

      if (!targetMatch.homeId || !targetMatch.awayId) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [matchId]: 'Both players must be assigned before saving.',
        }))
        return prev
      }

      const homeScore = Number.parseInt(targetMatch.homeScore, 10)
      const awayScore = Number.parseInt(targetMatch.awayScore, 10)

      if (Number.isNaN(homeScore) || Number.isNaN(awayScore) || homeScore === awayScore) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [matchId]: RESULT_ERROR,
        }))
        return prev
      }

      setErrors((prevErrors) => ({ ...prevErrors, [matchId]: null }))

      const winnerId = homeScore > awayScore ? targetMatch.homeId : targetMatch.awayId
      let nextRounds = prev.rounds.map((round) => ({
        ...round,
        matches: round.matches.map((match) => ({ ...match })),
      }))

      const currentMatch = nextRounds[roundIndex].matches[matchIndex]
      currentMatch.winnerId = winnerId
      currentMatch.status = 'finished'
      currentMatch.updatedAt = new Date().toLocaleString()

      nextRounds = advanceWinner(nextRounds, roundIndex, matchIndex, winnerId)
      const nextChampionId = getChampionId(nextRounds)

      return {
        ...prev,
        rounds: nextRounds,
        championId: nextChampionId,
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const handleResetMatch = (matchId) => {
    setState((prev) => {
      let roundIndex = 0
      let matchIndex = 0
      let targetMatch = null

      prev.rounds.forEach((round, rIndex) => {
        round.matches.forEach((match, mIndex) => {
          if (match.id === matchId) {
            roundIndex = rIndex
            matchIndex = mIndex
            targetMatch = match
          }
        })
      })

      if (!targetMatch) return prev

      let nextRounds = prev.rounds.map((round) => ({
        ...round,
        matches: round.matches.map((match) => ({ ...match })),
      }))

      const resetMatch = nextRounds[roundIndex].matches[matchIndex]
      const previousWinner = resetMatch.winnerId

      resetMatch.homeScore = ''
      resetMatch.awayScore = ''
      resetMatch.winnerId = null
      resetMatch.status = 'upcoming'
      resetMatch.updatedAt = new Date().toLocaleString()

      if (previousWinner) {
        nextRounds = clearDependentMatches(
          nextRounds,
          roundIndex,
          matchIndex,
          previousWinner,
        )
      }

      setErrors((prevErrors) => ({ ...prevErrors, [matchId]: null }))

      return {
        ...prev,
        rounds: nextRounds,
        championId: getChampionId(nextRounds),
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const handleResetTournament = () => {
    setErrors({})
    resetState()
  }

  return (
    <div className="min-h-screen">
      <LoadingOverlay isVisible={isLoading} />
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-16 pt-10">
        <ControlPanel
          onGenerate={handleGenerate}
          onReshuffle={handleReshuffle}
          onReset={handleResetTournament}
          canGenerate={canGenerate}
          hasBracket={isGenerated}
          onSync={(passkey) => syncToCloud(state, passkey)}
          isAdmin={isAdmin}
        />
        {!isGenerated && isAdmin && (
          <div className="space-y-4">
            <TeamRegistration
              teams={teams}
              onTeamChange={(teamId, value) => updateTeam(teamId, { name: value })}
              onLogoChange={(teamId, value) => updateTeam(teamId, { logo: value })}
              seedPreview={seedPreview
                ? seedPreview.reduce((pairs, team, index) => {
                    if (index % 2 === 0) pairs.push([team])
                    else pairs[pairs.length - 1].push(team)
                    return pairs
                  }, [])
                : null}
            />
            {errors.preview && (
              <p className="text-sm text-ember">{errors.preview}</p>
            )}
          </div>
        )}
        {!isGenerated && !isAdmin && (
          <div className="text-center p-10 glass-panel mt-10 rounded-xl max-w-xl mx-auto">
            <h2 className="text-2xl text-frost/70">Tournament not started</h2>
            <p className="text-frost/50 mt-2">Waiting for admin to generate the bracket...</p>
          </div>
        )}
        {isGenerated && rounds.length > 0 && (
          <div className="space-y-6">
            <BracketView
              rounds={bracketRounds}
              teams={teams}
              onScoreChange={handleScoreChange}
              onSave={handleSave}
              onReset={handleResetMatch}
              onToggleLive={handleToggleLive}
              errors={errors}
              isAdmin={isAdmin}
            />
            {isAdmin && (
              <details className="glass-panel rounded-2xl p-4">
                <summary className="cursor-pointer text-sm uppercase tracking-[0.3em] text-ember">
                  Edit Players
                </summary>
                <div className="mt-4">
                  <TeamRegistration
                    teams={teams}
                    onTeamChange={(teamId, value) => updateTeam(teamId, { name: value })}
                    onLogoChange={(teamId, value) => updateTeam(teamId, { logo: value })}
                    seedPreview={null}
                    showHeader={false}
                  />
                </div>
              </details>
            )}
            <ChampionBanner champion={champion} />
          </div>
        )}
      </main>
    </div>
  )
}
