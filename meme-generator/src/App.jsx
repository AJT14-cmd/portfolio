import { useState } from 'react'
import MemeGenerator from './components/MemeGenerator'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🎭 AI Meme Generator</h1>
        <p>Create hilarious memes with AI-powered text generation!</p>
      </header>
      <main>
        <MemeGenerator />
      </main>
    </div>
  )
}

export default App

