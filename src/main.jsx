import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import wordsCsv from './data/imposter_Wordbankv1.csv?raw'

const words = wordsCsv
  .trim()
  .split(/\r?\n/)
  .map(line => line.split(',')[0].trim())
  .filter(Boolean)

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
