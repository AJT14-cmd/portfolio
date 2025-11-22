import { useState } from 'react'
import { generateMeme } from '../api/imgflip'
import MemeDisplay from './MemeDisplay'
import './MemeGenerator.css'

function MemeGenerator() {
  const [prompt, setPrompt] = useState('')
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('181913649') // Drake pointing template
  const [memeUrl, setMemeUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Popular meme templates
  const templates = [
    { id: '181913649', name: 'Drake Pointing' },
    { id: '87743020', name: 'Two Buttons' },
    { id: '112126428', name: 'Distracted Boyfriend' },
    { id: '131087935', name: 'Running Away Balloon' },
    { id: '217743513', name: 'UNO Draw 25 Cards' },
  ]

  const handleGenerate = async () => {
    if (!topText && !bottomText) {
      setError('Please enter at least one text field!')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const url = await generateMeme(selectedTemplate, topText, bottomText)
      setMemeUrl(url)
    } catch (err) {
      setError(err.message || 'Failed to generate meme. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setTopText('')
    setBottomText('')
    setMemeUrl(null)
    setError(null)
  }

  return (
    <div className="meme-generator">
      <div className="generator-controls">
        <div className="input-group">
          <label htmlFor="template-select">Choose Meme Template:</label>
          <select
            id="template-select"
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="template-select"
          >
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="top-text">Top Text:</label>
          <input
            id="top-text"
            type="text"
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            placeholder="Enter top text..."
            className="text-input"
          />
        </div>

        <div className="input-group">
          <label htmlFor="bottom-text">Bottom Text:</label>
          <input
            id="bottom-text"
            type="text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            placeholder="Enter bottom text..."
            className="text-input"
          />
        </div>

        <div className="button-group">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Generating...' : 'Generate Meme'}
          </button>
          <button onClick={handleClear} className="btn btn-secondary">
            Clear
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
      </div>

      {memeUrl && <MemeDisplay memeUrl={memeUrl} />}
    </div>
  )
}

export default MemeGenerator

