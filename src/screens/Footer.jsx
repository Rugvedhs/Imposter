import React from 'react'

export default function Footer() {
  return (
    <footer style={{ padding: '1rem', borderTop: '1px solid #e6e6ef', marginTop: '2rem' }}>
      <small>© {new Date().getFullYear()} Imposter App</small>
    </footer>
  )
}
