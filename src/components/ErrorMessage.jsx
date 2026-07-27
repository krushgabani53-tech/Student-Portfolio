import './ErrorMessage.css';

function ErrorMessage({ message }) {
  return (
    <div className="error-container">
      <p className="error-text">⚠️ {message}</p>
    </div>
  );
}

export default ErrorMessage;
