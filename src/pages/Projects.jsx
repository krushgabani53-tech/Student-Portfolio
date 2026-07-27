import { useState, useEffect } from 'react'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

function Projects() {
  const [showDetails, setShowDetails] = useState(false)
  const [repositories, setRepositories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://api.github.com/users/krushgabani53-tech/repos')
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setRepositories(data)
      } catch (err) {
        setError('Failed to fetch repositories. Please try again later.')
        console.error("Error fetching repos:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchRepositories()
  }, [])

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

      <h2 style={{ marginTop: '2rem', color: 'var(--primary-color)' }}>GitHub Repositories</h2>
      
      {loading && <Spinner />}
      
      {error && <ErrorMessage message={error} />}
      
      {!loading && !error && repositories.length > 0 && (
        <div className="repos-grid" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', marginTop: '1rem' }}>
          {repositories.map(repo => (
            <div key={repo.id} className="project-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>{repo.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', marginBottom: '1rem', flexGrow: 1 }}>
                {repo.description || 'No description available'}
              </p>
              <a 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn"
                style={{ textAlign: 'center' }}
              >
                View Repository
              </a>
            </div>
          ))}
        </div>
      )}
      
      {!loading && !error && repositories.length === 0 && (
        <p>No repositories found.</p>
      )}
    </div>
  )
}

export default Projects
