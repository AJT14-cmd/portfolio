import './MemeDisplay.css'

function MemeDisplay({ memeUrl }) {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = memeUrl
    link.download = 'meme.png'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="meme-display">
      <div className="meme-container">
        <img src={memeUrl} alt="Generated Meme" className="meme-image" />
      </div>
      <button onClick={handleDownload} className="btn btn-download">
        Download Meme
      </button>
    </div>
  )
}

export default MemeDisplay

