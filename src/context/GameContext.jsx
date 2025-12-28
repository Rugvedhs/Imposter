import React, { createContext, useContext, useState } from 'react'
import words from '../data/words'
import { DEFAULT_ROUNDS } from '../constants'

const GameContext = createContext(null)

function makeCode(len = 6) {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

export function GameProvider({ children }) {
  const [partyCode, setPartyCode] = useState(null)
  const [players, setPlayers] = useState([]) // {id, name, isLeader, isImposter, points}
  const [rounds, setRounds] = useState([]) // array of {word, hint, submissions: []}
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0)
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0)
  const [gameMode, setGameMode] = useState({ type: 'classic', rounds: DEFAULT_ROUNDS })

  function createParty(name) {
    const code = makeCode()
    setPartyCode(code)
    const p = { id: 1, name: name || 'Player1', isLeader: true, isImposter: false, points: 0 }
    setPlayers([p])
    setRounds([])
    setCurrentRoundIndex(0)
    setCurrentTurnIndex(0)
    return code
  }

  function joinParty(name) {
    const id = players.length + 1
    const p = { id, name: name || `Player${id}`, isLeader: false, isImposter: false, points: 0 }
    setPlayers((s) => [...s, p])
    return id
  }

  function pickWordsForRounds(n = 1) {
    // simple random selection without repeats within this session
    const pool = [...words]
    const chosen = []
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(Math.random() * pool.length)
      const [w, h] = pool.splice(idx, 1)[0]
      chosen.push({ word: w, hint: h, submissions: [] })
    }
    return chosen
  }

  function startGame(mode = { type: 'classic', rounds: 1 }) {
    setGameMode(mode)
    const r = pickWordsForRounds(mode.rounds)
    setRounds(r)
    setCurrentRoundIndex(0)
    setCurrentTurnIndex(0)
    assignImposter()
  }

  function assignImposter() {
    if (players.length === 0) return
    const idx = Math.floor(Math.random() * players.length)
    setPlayers((ps) => ps.map((p, i) => ({ ...p, isImposter: i === idx })))
  }

  function submitWord(word) {
    // record submission for currentRoundIndex and currentTurnIndex
    setRounds((rs) => {
      const copy = rs.map((r) => ({ ...r }))
      const round = copy[currentRoundIndex]
      round.submissions = round.submissions || []
      round.submissions.push({ playerId: players[currentTurnIndex].id, word })
      return copy
    })
    // advance turn
    const nextTurn = currentTurnIndex + 1
    if (nextTurn >= players.length) {
      // end of round
      setCurrentRoundIndex((ri) => Math.min(ri + 1, rounds.length - 1))
      setCurrentTurnIndex(0)
    } else {
      setCurrentTurnIndex(nextTurn)
    }
  }

  function vote(votedPlayerId) {
    // simplistic: count votes stored temporarily on players (not persisted)
    // for demo, assume majority is reached if more than half of players selected same id: handled by caller
  }

  function resetGame() {
    setPartyCode(null)
    setPlayers([])
    setRounds([])
    setCurrentRoundIndex(0)
    setCurrentTurnIndex(0)
    setGameMode({ type: 'classic', rounds: 1 })
  }

  return (
    <GameContext.Provider
      value={{
        partyCode,
        players,
        rounds,
        currentRoundIndex,
        currentTurnIndex,
        gameMode,
        createParty,
        joinParty,
        startGame,
        assignImposter,
        submitWord,
        resetGame,
        setPlayers,
        setPartyCode,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => useContext(GameContext)

export default GameContext
