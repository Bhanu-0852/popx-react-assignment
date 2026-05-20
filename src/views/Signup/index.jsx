import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

export default function Signup() {
  const navigate = useNavigate();

  // 1. State to track user inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [agency, setAgency] = useState('yes'); // Default radio selection
  
  // 2. Strict Security & Format Validations
  const isNameValid = name.trim().length > 2; // At least 3 characters
  const isPhoneValid = /^\d{10}$/.test(phone); // Exactly 10 digits
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);

  // Form is only valid if ALL required fields pass validation
  const isFormValid = isNameValid && isPhoneValid && isEmailValid && isPasswordValid;

  // 3. Handle Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/'); // Navigates back to Landing on successful account creation
    }
  };

  return (
    <div className="signup-container animate-page">
      <h1>Create your <br/> PopX account</h1>

      <form className="signup-form" onSubmit={handleSubmit}>
        
        {/* Full Name */}
        <div className={`input-group ${name.length > 0 && !isNameValid ? 'has-error' : ''}`}>
          <label>Full Name<span>*</span></label>
          <input 
            type="text" 
            placeholder="John Doe" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
          />
          {name.length > 0 && !isNameValid && (
            <span className="error-message">Name must be at least 3 characters.</span>
          )}
        </div>

        {/* Phone Number */}
        <div className={`input-group ${phone.length > 0 && !isPhoneValid ? 'has-error' : ''}`}>
          <label>Phone number<span>*</span></label>
          <input 
            type="tel" 
            placeholder="9876543210" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required 
          />
          {phone.length > 0 && !isPhoneValid && (
            <span className="error-message">Enter a valid 10-digit phone number.</span>
          )}
        </div>

        {/* Email Address */}
        <div className={`input-group ${email.length > 0 && !isEmailValid ? 'has-error' : ''}`}>
          <label>Email address<span>*</span></label>
          <input 
            type="email" 
            placeholder="johndoe@gmail.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          {email.length > 0 && !isEmailValid && (
            <span className="error-message">Please enter a valid email address.</span>
          )}
        </div>

        {/* Password */}
        <div className={`input-group ${password.length > 0 && !isPasswordValid ? 'has-error' : ''}`}>
          <label>Password<span>*</span></label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          {password.length > 0 && !isPasswordValid && (
            <span className="error-message">Must be 8+ chars with letters & numbers.</span>
          )}
        </div>

        {/* Company Name (Optional, no validation error UI needed) */}
        <div className="input-group">
          <label>Company name</label>
          <input 
            type="text" 
            placeholder="Alphabet Inc." 
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        {/* Agency Selection */}
        <div className="radio-group">
          <label className="radio-title">Are you an Agency?<span>*</span></label>
          <div className="radio-options">
            <label className="radio-label">
              <input 
                type="radio" 
                name="agency" 
                value="yes" 
                checked={agency === 'yes'}
                onChange={(e) => setAgency(e.target.value)} 
              />
              <span className="custom-radio"></span>
              Yes
            </label>
            <label className="radio-label">
              <input 
                type="radio" 
                name="agency" 
                value="no" 
                checked={agency === 'no'}
                onChange={(e) => setAgency(e.target.value)} 
              />
              <span className="custom-radio"></span>
              No
            </label>
          </div>
        </div>

        {/* Dynamic Button State */}
        <div className="signup-action">
          <button 
            type="submit" 
            className={`btn-primary ${isFormValid ? 'active' : ''}`}
            disabled={!isFormValid}
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}