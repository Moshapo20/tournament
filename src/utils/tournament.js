import { shuffleArray } from './shuffle.js'

export const ROUND_LABELS = [
  'Round of 16',
  'Quarterfinals',
  'Semifinals',
  'Final',
]

export function createEmptyTeams() {
  return Array.from({ length: 16 }, (_, index) => ({
    id: `team-${index + 1}`,
    name: '',
    logo: '',
  }))
}

export function createEmptyTournament() {
  return {
    teams: createEmptyTeams(),
    rounds: [],
    isGenerated: false,
    seedPreview: null,
    championId: null,
    lastUpdated: null,
    startedAt: null,
  }
}

export function buildBracketFromTeams(teams, previewOrder) {
  const orderedTeams = previewOrder ?? shuffleArray(teams)
  const rounds = []

  const roundOf16 = Array.from({ length: 8 }, (_, index) => {
    const home = orderedTeams[index * 2]
    const away = orderedTeams[index * 2 + 1]
    return createMatch(`r16-${index + 1}`, home?.id, away?.id)
  })

  rounds.push({ name: ROUND_LABELS[0], matches: roundOf16 })
  rounds.push({ name: ROUND_LABELS[1], matches: buildEmptyRound('qf', 4) })
  rounds.push({ name: ROUND_LABELS[2], matches: buildEmptyRound('sf', 2) })
  rounds.push({ name: ROUND_LABELS[3], matches: buildEmptyRound('f', 1) })

  return rounds
}

export function buildSeedRounds(rounds, teams) {
  const teamMap = new Map(teams.map((team) => [team.id, team]))

  return rounds.map((round) => ({
    title: round.name,
    seeds: round.matches.map((match) => {
      const home = teamMap.get(match.homeId) || null
      const away = teamMap.get(match.awayId) || null
      return {
        id: match.id,
        data: match,
        teams: [
          {
            name: home?.name || 'TBD',
            score: match.homeScore,
          },
          {
            name: away?.name || 'TBD',
            score: match.awayScore,
          },
        ],
      }
    }),
  }))
}

export function cloneRounds(rounds) {
  return rounds.map((round) => ({
    ...round,
    matches: round.matches.map((match) => ({ ...match })),
  }))
}

export function getNextMatchInfo(roundIndex, matchIndex) {
  if (roundIndex === 0) {
    return {
      roundIndex: 1,
      matchIndex: Math.floor(matchIndex / 2),
      slot: matchIndex % 2,
    }
  }
  if (roundIndex === 1) {
    return {
      roundIndex: 2,
      matchIndex: Math.floor(matchIndex / 2),
      slot: matchIndex % 2,
    }
  }
  if (roundIndex === 2) {
    return {
      roundIndex: 3,
      matchIndex: 0,
      slot: matchIndex,
    }
  }
  return null
}

export function advanceWinner(rounds, roundIndex, matchIndex, winnerId) {
  const nextInfo = getNextMatchInfo(roundIndex, matchIndex)
  if (!nextInfo) return rounds

  const nextRounds = cloneRounds(rounds)
  const nextMatch = nextRounds[nextInfo.roundIndex].matches[nextInfo.matchIndex]

  if (nextInfo.slot === 0) {
    nextMatch.homeId = winnerId
  } else {
    nextMatch.awayId = winnerId
  }

  nextMatch.homeScore = ''
  nextMatch.awayScore = ''
  nextMatch.winnerId = null
  nextMatch.status = 'upcoming'
  nextMatch.updatedAt = null

  return nextRounds
}

export function clearDependentMatches(rounds, roundIndex, matchIndex, teamId) {
  const nextInfo = getNextMatchInfo(roundIndex, matchIndex)
  if (!nextInfo) return rounds

  const nextRounds = cloneRounds(rounds)
  const nextMatch = nextRounds[nextInfo.roundIndex].matches[nextInfo.matchIndex]
  const slotKey = nextInfo.slot === 0 ? 'homeId' : 'awayId'

  if (nextMatch[slotKey] === teamId) {
    nextMatch[slotKey] = null
    nextMatch.homeScore = ''
    nextMatch.awayScore = ''
    nextMatch.winnerId = null
    nextMatch.status = 'upcoming'
    nextMatch.updatedAt = null

    return clearDependentMatches(
      nextRounds,
      nextInfo.roundIndex,
      nextInfo.matchIndex,
      teamId,
    )
  }

  return nextRounds
}

export function getChampionId(rounds) {
  const finalRound = rounds[3]
  if (!finalRound) return null
  const finalMatch = finalRound.matches[0]
  return finalMatch?.winnerId || null
}

function buildEmptyRound(prefix, count) {
  return Array.from({ length: count }, (_, index) =>
    createMatch(`${prefix}-${index + 1}`),
  )
}

function createMatch(id, homeId = null, awayId = null) {
  return {
    id,
    homeId,
    awayId,
    homeScore: '',
    awayScore: '',
    winnerId: null,
    status: 'upcoming',
    updatedAt: null,
  }
}
