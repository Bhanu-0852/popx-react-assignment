import { useNavigate } from 'react-router-dom';
import './index.css';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container animate-page">
      <div className="landing-content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, <br/> consectetur adipiscing elit,</p>
      </div>
      
      <div className="landing-actions">
        {/* Changed class names to prevent CSS leaking from other pages */}
        <button 
          className="landing-btn-primary" 
          onClick={() => navigate('/signup')}
        >
          Create Account
        </button>
        <button 
          className="landing-btn-secondary" 
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}