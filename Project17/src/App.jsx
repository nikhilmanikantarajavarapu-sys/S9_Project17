import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './Login'
import Dashboard from './Dashboard'
import Error from './Error'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/error" element={<Error />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  )
}

export default App
