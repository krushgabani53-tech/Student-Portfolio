import { useState } from 'react'

function Projects() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="page projects">
      <h1>My Projects</h1>
      <div className="project-card">
        <h2>Project Alpha</h2>
        <p>A cool React application with state management.</p>
        <button onClick={() => setShowDetails(!showDetails)} className="toggle-btn">
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
        {showDetails && (
          <div className="info-panel">
            <p><strong>Technologies used:</strong> React, Vite, React Router, plain CSS.</p>
            <p>This project demonstrates component-based architecture and declarative routing.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Projects
