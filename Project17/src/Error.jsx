import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate('/login');
  }

  return (
    <div className="error-container">
      <div className="error-card">
        <div className="error-code">❌</div>
        <h1 className="error-title">Login Failed</h1>
        <p className="error-message">
          Invalid username or password. Please check your credentials and try again.
        </p>
        <button className="error-button" onClick={handleRetry}>
          Back to Login
        </button>
      </div>
    </div>
  )
}

export default Error
