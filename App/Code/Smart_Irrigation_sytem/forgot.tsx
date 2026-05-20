import React from 'react';
import './styles.css';

/**
 * ForgotScreen
 * TSX version of forgot.html. Matches the design system used in Login.
 */
const ForgotScreen: React.FC = () => {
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
          <h1 className="title">Forgot Password</h1>
        </header>

        {/* Content */}
        <section className="form-section">
          <p className="helper" id="helper-text">Enter your email address to reset your password.</p>

          {/* Email Field */}
          <div className="input-wrap" aria-describedby="helper-text">
            <div className="input-bg" />
            <span className="icon-chip icon-outline" aria-hidden="true">
              {/* Envelope inside rounded square outline (green) */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="9" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M6 9h12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9Z" stroke="#437D29" strokeWidth="1.6" fill="none" />
                <path d="M18 9l-6 4l-6-4" stroke="#437D29" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <input type="email" name="email" placeholder="Enter your email" className="input" aria-label="Email" />
          </div>

          {/* Submit CTA Button */}
          <button className="btn-primary" type="button">Reset Password</button>
        </section>

        {/* Home Indicator */}
        <div className="home-indicator">
          <span className="indicator"></span>
        </div>
      </main>
    </>
  );
};

export default ForgotScreen;