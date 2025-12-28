import React from 'react'
import { Link } from 'react-router-dom'
import { APP_NAME } from '../constants'

export default function Header() {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #e6e6ef' }}>
      <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>{APP_NAME}</h2>
        <div style={{ marginLeft: '1rem' }}>
          <Link to="/">Lobby</Link>
          {' | '}
          <Link to="/mode">Mode</Link>
          {' | '}
          <Link to="/game">Game</Link>
          {' | '}
          <Link to="/vote">Vote</Link>
        </div>
      </nav>
    </header>
  )
}
