import React, { useState, useEffect } from 'react'
import { useGame } from '../context/GameContext'
import { useNavigate } from 'react-router-dom'

export default function GameRound() {
  const { players, rounds, currentRoundIndex, currentTurnIndex, submitWord, assignImposter } = useGame()
  const [input, setInput] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    // ensure roles are assigned
    if (players.length > 0) assignImposter()
  }, [])

  if (!rounds || rounds.length === 0) return <div style={{ padding: 20 }}>No rounds loaded.</div>

  const round = rounds[currentRoundIndex]
  const currentPlayer = players[currentTurnIndex] || { name: '—' }

  function handleSubmit() {
    // naive AI filter: only letters and single word
    const cleaned = input.trim().split(/\s+/)[0] || ''
    if (!cleaned) return
    submitWord(cleaned)
    setInput('')
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Round {currentRoundIndex + 1} / {rounds.length}</h2>

      <p>Current turn: {currentPlayer.name} (player {currentPlayer.id})</p>

      {currentPlayer.isImposter ? (
        <div>
          <p><strong>You are the Imposter</strong></p>
          <p>Hint: {round.hint}</p>
        </div>
      ) : (
        <div>
          <p><strong>You are NOT the Imposter</strong></p>
          <p>Word: {round.word}</p>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a single word" />
        <button onClick={handleSubmit} style={{ marginLeft: 8 }}>Submit</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => nav('/vote')}>Go to Voting</button>
      </div>
    </div>
  )
}
