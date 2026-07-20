import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setMessage(e.target.value)
  }

  return (
    <div className="page contact">
      <h1>Contact Me</h1>
      <div className="form-group">
        <label htmlFor="message">Your Message:</label>
        <textarea
          id="message"
          value={message}
          onChange={handleChange}
          placeholder="Type your message here..."
          rows="5"
        />
      </div>
      
      <div className="live-preview">
        <h3>Live Preview:</h3>
        <p className="preview-text">
          {message || <span className="placeholder">Start typing to see preview...</span>}
        </p>
        <div className="char-count">
          Character count: <strong>{message.length}</strong>
        </div>
      </div>
    </div>
  )
}

export default Contact
