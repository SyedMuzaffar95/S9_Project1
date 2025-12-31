import { useState } from 'react'
import reactLogo from '/gear_10450744.png'
import viteLogo from '/globe_10859257.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://www.google.com" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://safety.google/intl/en_sg/settings/privacy-settings/" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Search+Settings</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <p className="read-the-docs">
        Click on the Search and Settings logos to learn more
      </p>
    </>
  )
}

export default App
