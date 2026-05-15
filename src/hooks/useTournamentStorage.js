import { useEffect, useState } from 'react'
import { clearTournament, loadTournament, saveTournament } from '../utils/storage.js'
import { createEmptyTournament } from '../utils/tournament.js'

export default function useTournamentStorage() {
  const [state, setState] = useState(() => loadTournament() || createEmptyTournament())

  useEffect(() => {
    saveTournament(state)
  }, [state])

  const reset = () => {
    clearTournament()
    setState(createEmptyTournament())
  }

  return [state, setState, reset]
}
