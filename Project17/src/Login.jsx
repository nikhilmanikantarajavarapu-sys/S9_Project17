import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (loginData.username === "user" && loginData.password === "user123") {
            navigate('/dashboard');
        } else {
            navigate('/error');
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Welcome Back</h1>
                    <p>Sign in to your account to continue</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input 
                            id="username"
                            name="username" 
                            placeholder="Enter your username" 
                            onChange={handleChange}
                            value={loginData.username}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            id="password"
                            name="password" 
                            type="password" 
                            placeholder="Enter your password" 
                            onChange={handleChange}
                            value={loginData.password}
                        />
                    </div>
                    <button type="submit" className="login-button">Sign In</button>
                </form>
                <div style={{ textAlign: 'center', marginTop: '1.5rem', color: '#999', fontSize: '0.9rem' }}>
                    <p>Demo credentials: user / user123</p>
                </div>
            </div>
        </div>
    )
}

export default Login;