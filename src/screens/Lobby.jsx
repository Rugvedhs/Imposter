import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

export default function Lobby() {
  const { partyCode, players, createParty, joinParty } = useGame()
  const [name, setName] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [rulesOpen, setRulesOpen] = useState(false)
  const nav = useNavigate()

  function handleCreate() {
    const code = createParty(name || 'Leader')
    setTimeout(() => nav('/mode'), 200)
  }

  function handleJoin() {
    joinParty(name || 'Guest')
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ position: 'relative' }}>
        <button onClick={() => setRulesOpen((s) => !s)} style={{ position: 'absolute', right: 0 }}>
          Rules
        </button>
        {rulesOpen && (
          <div style={{ position: 'absolute', right: 0, top: 32, border: '1px solid #ccc', padding: 8, width: 280 }}>
            <strong>Rules</strong>
            <p>Enter a nickname. Leader creates a party and invites others. Leader starts the game.</p>
          </div>
        )}
      </div>

      <h2>Lobby</h2>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your nickname" />
        <button onClick={handleCreate}>Create Party</button>
        <input value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="Party code" />
        <button onClick={handleJoin}>Join</button>
      </div>

      {partyCode && (
        <div style={{ marginTop: 16 }}>
          <p>Party Code: <strong>{partyCode}</strong></p>
          <p>Players:</p>
          <ul>
            {players.map((p) => (
              <li key={p.id}>{p.id} — {p.name} {p.isLeader ? '(leader)' : ''}</li>
            ))}
          </ul>
          <button onClick={() => nav('/mode')}>Go to Mode Vote</button>
        </div>
      )}
    </div>
  )
}
