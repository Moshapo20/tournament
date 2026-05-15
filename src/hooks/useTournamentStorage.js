import { useEffect, useState } from 'react'
import { createEmptyTournament } from '../utils/tournament.js'

export default function useTournamentStorage() {
  const [state, setState] = useState(createEmptyTournament)
  const [isLoading, setIsLoading] = useState(true)

  // 1. Load from KV on mount
  useEffect(() => {
    async function loadFromCloud() {
      try {
        const res = await fetch('/api/sync')
        const data = await res.json()
        if (data) {
          setState(data)
        }
      } catch (e) {
        console.error('Failed to load from cloud', e)
      } finally {
        setIsLoading(false)
      }
    }
    loadFromCloud()
  }, [])

  // 2. Sync to KV whenever state changes completely (admin action)
  const syncToCloud = async (newState, passkey) => {
    try {
      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey, state: newState }),
      })
      if (!res.ok) {
        throw new Error('Sync failed')
      }
      return true
    } catch (e) {
      console.error(e)
      return false
    }
  }

  const enhancedSetState = (updateFn) => {
    setState((prev) => {
      const newState = typeof updateFn === 'function' ? updateFn(prev) : updateFn;
      // We don't auto-sync here because we don't have the passkey synchronously in all functions.
      // The Sync button in the UI will handle pushing to Vercel KV.
      return newState
    })
  }

  const reset = () => {
    setState(createEmptyTournament())
  }

  return [state, enhancedSetState, reset, isLoading, syncToCloud]
}
