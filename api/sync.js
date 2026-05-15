import { kv } from '@vercel/kv'

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const state = await kv.get('tournament_state')
      return res.status(200).json(state || null)
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch tournament' })
    }
  }

  if (req.method === 'POST') {
    const { passkey, state } = req.body

    // Simple security: The admin must pass the correct key set in Vercel.
    if (passkey !== process.env.ADMIN_PASSKEY) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    try {
      await kv.set('tournament_state', state)
      return res.status(200).json({ success: true })
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save tournament' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
