import React, { useState } from 'react'
import { useGame } from '../context/GameContext'
import { useNavigate } from 'react-router-dom'

export default function ModeVote() {
  const { players, startGame } = useGame()
  const [rounds, setRounds] = useState(1)
  const [mode, setMode] = useState('classic')
  const nav = useNavigate()

  function handleStart() {
    const gm = { type: mode === 'classic' ? 'classic' : 'tournament', rounds: Number(rounds) }
    startGame(gm)
    nav('/game')
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Choose Game Mode</h2>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <label>
          <input type="radio" checked={mode === 'classic'} onChange={() => setMode('classic')} /> Classic (1 round)
        </label>
        <label>
          <input type="radio" checked={mode !== 'classic'} onChange={() => setMode('tournament')} /> Tournament
        </label>
        {mode === 'tournament' && (
          <select value={rounds} onChange={(e) => setRounds(e.target.value)}>
            <option value={3}>3</option>
            <option value={5}>5</option>
            <option value={7}>7</option>
            <option value={9}>9</option>
          </select>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <p>Players in party: {players.length}</p>
        <button onClick={handleStart}>Start Game</button>
      </div>
    </div>
  )
}
