import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ControlPanel({
  onGenerate,
  onReshuffle,
  onReset,
  canGenerate,
  hasBracket,
  onSync,
  isAdmin,
}) {
  const [passkey, setPasskey] = useState('')
  const [syncStatus, setSyncStatus] = useState('')

  const handleSync = async () => {
    setSyncStatus('Syncing...')
    const success = await onSync(passkey)
    setSyncStatus(success ? 'Synced!' : 'Failed')
    setTimeout(() => setSyncStatus(''), 2000)
  }

  if (!isAdmin) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-panel glow-border flex flex-col gap-4 rounded-2xl px-4 py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-frost/70">
          <span className="text-ember font-bold uppercase tracking-widest mr-2">Admin Panel</span>
          {hasBracket ? 'Tournament live! Kick-off!' : 'Register players and generate matches'}
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <input 
            type="password"
            placeholder="Admin Passkey"
            className="rounded-lg border border-frost/20 bg-carbon/80 px-3 py-1 text-sm text-frost outline-none focus:border-ember w-32"
            value={passkey}
            onChange={(e) => setPasskey(e.target.value)}
          />
          <button
            type="button"
            onClick={handleSync}
            className="rounded-full bg-ember px-4 py-1 text-xs uppercase tracking-wider text-frost shadow-glow transition hover:bg-emberSoft"
          >
            {syncStatus || 'Push to Live'}
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReshuffle}
          disabled={hasBracket}
          className="rounded-full border border-ember/40 px-4 py-2 text-sm uppercase tracking-wider text-frost/80 transition hover:border-ember hover:text-frost disabled:opacity-40"
        >
          Reshuffle Players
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
