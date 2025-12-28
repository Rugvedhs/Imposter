import React from 'react'
import { useGame } from '../context/GameContext'

export default function Leaderboard() {
  const { players } = useGame()
  const sorted = [...players].sort((a, b) => (b.points || 0) - (a.points || 0))

  return (
    <div style={{ padding: 20 }}>
      <h2>Leaderboard</h2>
      <ol>
        {sorted.map((p) => (
          <li key={p.id}>{p.name} — {p.points || 0} pts</li>
        ))}
      </ol>
    </div>
  )
}
