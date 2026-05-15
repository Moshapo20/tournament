export const STORAGE_KEY = 'efb-top16-tournament-v1'

export function saveTournament(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Failed to save tournament state', error)
  }
}

export function loadTournament() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (error) {
    console.error('Failed to load tournament state', error)
    return null
  }
}

export function clearTournament() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear tournament state', error)
  }
}
