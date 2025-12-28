import React from 'react'
import { useGame } from '../context/GameContext'

export default function Vote() {
  const { players } = useGame()

  return (
    <div style={{ padding: 20 }}>
      <h2>Voting</h2>
      <p>Select the player you think is the imposter:</p>
      <ul>
        {players.map((p) => (
          <li key={p.id}>{p.id} — {p.name}</li>
        ))}
      </ul>
      <p>Voting UI placeholder — implement vote counting and majority logic.</p>
    </div>
  )
}
