import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>
      <div className="dashboard-content">
        <h2>Welcome to Your Dashboard!</h2>
        <p>
          You have successfully logged in. This is your personal dashboard where you can manage your account and access various features. 
          Feel free to explore and customize your experience.
        </p>
      </div>
    </div>
  )
}

export default Dashboard
