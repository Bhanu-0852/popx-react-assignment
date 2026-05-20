import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

export default function Login() {
  const navigate = useNavigate();
  
  // 1. State to track user inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 2. Security Validation Logic
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);

  const isFormValid = isEmailValid && isPasswordValid;

  // 3. Handle Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/profile');
    }
  };

  return (
    <div className="login-container animate-page">
      <h1>Signin to your <br/> PopX account</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet,<br/> consectetur adipiscing elit,</p>

      <form className="login-form" onSubmit={handleSubmit}>
        
        {/* Email Field with Error Handling */}
        <div className={`input-group ${email.length > 0 && !isEmailValid ? 'has-error' : ''}`}>
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="Enter email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          {email.length > 0 && !isEmailValid && (
            <span className="error-message">Please enter a valid email address</span>
          )}
        </div>

        {/* Password Field with Error Handling */}
        <div className={`input-group ${password.length > 0 && !isPasswordValid ? 'has-error' : ''}`}>
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          {password.length > 0 && !isPasswordValid && (
            <span className="error-message">Must be at least 8 characters with letters & numbers.</span>
          )}
        </div>

        <button 
          type="submit" 
          className={`btn-login ${isFormValid ? 'active' : ''}`}
          disabled={!isFormValid}
        >
          Login
        </button>
      </form>
    </div>
  );
}