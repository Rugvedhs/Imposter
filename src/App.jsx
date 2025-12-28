import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './screens/Header'
import Footer from './screens/Footer'
import Lobby from './screens/Lobby'
import ModeVote from './screens/ModeVote'
import GameRound from './screens/GameRound'
import Vote from './screens/Vote'
import Leaderboard from './screens/Leaderboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <Routes>
          <Route path="/" element={<Lobby />} />
          <Route path="/mode" element={<ModeVote />} />
          <Route path="/game" element={<GameRound />} />
          <Route path="/vote" element={<Vote />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
        <div style={{ flex: 1 }} />
        <Footer />
      </div>
    </BrowserRouter>
  )
}
