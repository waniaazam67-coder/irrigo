import React, { useState } from 'react';
import './styles.css';

/**
 * SignupScreen
 * TSX version of signup.html. Matches the Figma layout with name, email (valid check),
 * password + eye toggle, terms checkbox, and Sign Up CTA.
 */
const SignupScreen: React.FC = () => {
  const [name, setName] = useState('James Schleifer');
  const [email, setEmail] = useState('jamesschleifer@gmail.com');
  const [password, setPassword] = useState('Password123');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  return (
    <>
      <div className="page-bg" />
      <main className="phone-frame">
        {/* Status Bar (iOS style) */}
        <div className="status-bar">
          <span className="time">9:41</span>
          <div className="status-icons" aria-hidden="true">
            <svg width="54" height="12" viewBox="0 0 54 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="42" y="2" width="10" height="8" rx="2" stroke="#232B43" strokeWidth="1.2" />
              <rect x="52" y="4" width="1" height="4" fill="#232B43" />
              <path d="M26 9c1.9-1.9 5.1-1.9 7 0M28 7c1-1 3-1 4 0" stroke="#232B43" strokeWidth="1.2" strokeLinecap="round" />
              <rect x="18" y="2" width="6" height="8" rx="1.5" fill="#232B43" />
            </svg>
          </div>
        </div>

        {/* Top Nav */}
        <header className="top-nav" role="banner">
          <a className="back-btn" href="/index.html" aria-label="Back to Login">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="#232B43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <h1 className="title">Sign Up</h1>
        </header>

        {/* Content */}
        <section className="form-section">
          {/* Name Field */}
          <div className="input-wrap">
            <div className="input-bg" />
            <span className="icon-chip icon-outline" aria-hidden="true">
              {/* Person inside rounded square outline (green) */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="9" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <circle cx="12" cy="10" r="2.4" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M6.5 17c1.7-2.3 4.1-2.6 5.5-2.6 1.4 0 4 .3 5.5 2.6" stroke="#437D29" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <input
              type="text"
              name="name"
              placeholder="James Schleifer"
              className="input"
              aria-label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email Field (valid state with checkmark) */}
          <div className="input-wrap">
            <div className="input-bg" />
            <span className="icon-chip icon-outline" aria-hidden="true">
              {/* Envelope inside rounded square outline (green) */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="9" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M6 9h12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9Z" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M18 9l-6 4l-6-4" stroke="#437D29" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <input
              type="email"
              name="email"
              placeholder="jamesschleifer@gmail.com"
              className="input"
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {/* Right-end success icon */}
            <span className="end-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#437D29" />
                <path d="M8 12.5l2.3 2.3L16 9.8" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>

          {/* Password Field */}
          <div className="input-wrap">
            <div className="input-bg" />
            <span className="icon-chip icon-outline" aria-hidden="true">
              {/* Lock inside rounded square outline (green) */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="9" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <rect x="8" y="11" width="8" height="6" rx="2" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11" stroke="#437D29" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              className="input"
              aria-label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="eye-btn" type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword((v) => !v)}>
              <span className="eye-icon" aria-hidden="true">
                {/* Eye slash inside a subtle circular stroke */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="#E5E7EB" strokeWidth="1.5" fill="#FFFFFF" />
                  <path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6Z" stroke="#A1A8B0" strokeWidth="1.5" fill="none" />
                  <path d="M3 3l18 18" stroke="#A1A8B0" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </div>

          {/* Terms agreement */}
          <div className="checkbox-row">
            <input
              id="agree"
              type="checkbox"
              className="checkbox-input"
              aria-label="Agree to Terms of Service and Privacy Policy"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <span className="checkbox-box" aria-hidden="true"></span>
            <label htmlFor="agree" className="checkbox-label">
              I agree to the medico <a href="#" className="terms-link">Terms of Service</a> and <a href="#" className="terms-link">Privacy Policy</a>
            </label>
          </div>

          {/* Submit CTA Button */}
          <button className="btn-primary" type="button" disabled={!agree}>Sign Up</button>

          {/* Footer copy to match screenshot */}
          <p className="signup-prompt">Don’t have an account? <a href="#" className="link">Sign Up</a></p>
        </section>

        {/* Home Indicator */}
        <div className="home-indicator">
          <span className="indicator"></span>
        </div>
      </main>
    </>
  );
};

export default SignupScreen;