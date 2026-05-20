// Lightweight local type shims so this file type-checks even
// if React types/packages are not installed in this context.
declare namespace JSX { interface IntrinsicElements { [elemName: string]: any } }
declare module 'react' {
  export type FC<P = {}> = (props: P) => any;
  export function useState<T>(initial: T): [T, (v: T) => void];
  const React: any;
  export default React;
}
declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

import React, { useState } from 'react';
import './styles.css';

/**
 * LoginScreen
 * Replicates the implemented Login page markup (index.html) in React/TSX form,
 * matching the Figma design: dark title, pill inputs with left icon chips,
 * right-end success check for email, eye toggle for password, primary CTA,
 * signup prompt, plain OR divider, and social login buttons.
 */
const LoginScreen = () => {
  const [email, setEmail] = useState<string>('jamesschleifer@gmail.com');
  const [password, setPassword] = useState<string>('Password123');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const togglePassword = () => setShowPassword((v: boolean) => !v);

  return (
    <>
      <div className="page-bg"></div>
      <main className="phone-frame">
        {/* Status Bar (iOS style) */}
        <div className="status-bar">
          <span className="time">9:41</span>
          <div className="status-icons" aria-hidden="true">
            <svg width="54" height="12" viewBox="0 0 54 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Simplified cellular/wifi/battery icons */}
              <rect x="42" y="2" width="10" height="8" rx="2" stroke="#232B43" strokeWidth="1.2" />
              <rect x="52" y="4" width="1" height="4" fill="#232B43" />
              <path d="M26 9c1.9-1.9 5.1-1.9 7 0M28 7c1-1 3-1 4 0" stroke="#232B43" strokeWidth="1.2" strokeLinecap="round" />
              <rect x="18" y="2" width="6" height="8" rx="1.5" fill="#232B43" />
            </svg>
          </div>
        </div>

        {/* Top Nav */}
        <header className="top-nav" role="banner">
          <button className="back-btn" aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="#232B43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h1 className="title">Login</h1>
        </header>

        {/* Form Fields */}
        <section className="form-section">
          {/* Email Field (valid state with checkmark) */}
          <div className="input-wrap">
            <div className="input-bg"></div>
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
              placeholder="Enter your email"
              className="input"
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {/* Right-end success icon (always shown to replicate Figma state) */}
            <span className="end-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#437D29" />
                <path d="M8 12.5l2.3 2.3L16 9.8" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>

          {/* Password Field */}
          <div className="input-wrap">
            <div className="input-bg"></div>
            <span className="icon-chip icon-filled" aria-hidden="true">
              {/* Lock inside green filled circle */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#437D29" />
                <rect x="8" y="11" width="8" height="6" rx="2" fill="#FFFFFF" />
                <path d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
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
            <button className="eye-btn" type="button" aria-label="Toggle password visibility" onClick={togglePassword}>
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

          <a href="/forgot.html" className="forgot">Forgot Password?</a>

          {/* Login CTA Button */}
          <button className="btn-primary" type="button">Login</button>

          {/* Signup prompt (above OR) */}
          <p className="signup-prompt">Don’t have an account? <a href="#" className="link">Sign Up</a></p>

          {/* OR Divider */}
          <div className="or-divider" role="separator" aria-label="OR">
            <span className="line"></span>
            <span className="label">OR</span>
            <span className="line"></span>
          </div>

          {/* Login Options (Google, Apple, Facebook) */}
          <div className="login-options" role="group" aria-label="Sign in options">
            <button className="btn-social" aria-label="Sign in with Google" type="button">
              <span className="social-icon google" aria-hidden="true">
                {/* Google multi-color G */}
                <svg width="24" height="24" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.7 0 7 1.3 9.6 3.9l5.6-5.6C34.9 3.1 29.8 1 24 1 14.6 1 6.5 6.3 2.8 14.1l7.1 5.5C12 13.6 17.6 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.5 24.5c0-1.7-.2-3.3-.5-4.8H24v9.1h12.7c-.6 3.2-2.5 5.9-5.3 7.7l8.1 6.3c4.7-4.3 7-10.6 7-18.3z"/>
                  <path fill="#FBBC05" d="M9.9 19.6l-7.1-5.5C1.6 16.3 1 19.1 1 22c0 3 0.6 5.8 1.7 8.4l7.7-6C9.7 23.1 9.3 21.6 9.3 20c0-.1.2-.3.6-.4z"/>
                  <path fill="#34A853" d="M24 47c6.4 0 11.8-2.1 15.7-5.7l-8.1-6.3c-2.2 1.4-5 2.3-7.6 2.3-6.5 0-12-4.2-14-10l-7.7 6C6.5 41.7 14.6 47 24 47z"/>
                </svg>
              </span>
              <span className="social-text">Sign in with Google</span>
            </button>

            <button className="btn-social" aria-label="Sign in with Apple" type="button">
              <span className="social-icon apple" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#000" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.365 13.149c-.012-2.266 1.852-3.349 1.936-3.402-1.055-1.545-2.702-1.758-3.285-1.779-1.398-.142-2.726.822-3.44.822-.709 0-1.803-.802-2.967-.781-1.524.022-2.935.885-3.72 2.246-1.596 2.765-.409 6.861 1.148 9.112.761 1.105 1.666 2.349 2.859 2.309 1.147-.045 1.582-.747 2.979-.747 1.383 0 1.794.747 2.98.725 1.238-.02 2.023-1.105 2.78-2.214a9.533 9.533 0 0 0 1.26-2.568c-2.772-1.088-2.467-3.357-2.45-3.823z"/>
                  <path d="M14.081 6.667c.619-.75 1.035-1.787.923-2.829-.892.036-1.972.593-2.611 1.342-.571.667-1.07 1.748-.936 2.77.988.077 2.006-.499 2.624-1.283z"/>
                </svg>
              </span>
              <span className="social-text">Sign in with Apple</span>
            </button>

            <button className="btn-social" aria-label="Sign in with Facebook" type="button">
              <span className="social-icon facebook" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="#1877F2" />
                  <path d="M13.5 8.5h-1.3c-.6 0-.7.3-.7.7V10h2l-.3 2h-1.7v5H9.8v-5H8.5v-2h1.3v-1c0-1.3.7-2.5 2.5-2.5h1.2v1.5Z" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="social-text">Sign in with Facebook</span>
            </button>
          </div>
        </section>

        {/* Home Indicator */}
        <div className="home-indicator">
          <span className="indicator"></span>
        </div>
      </main>
    </>
  );
};

export default LoginScreen;