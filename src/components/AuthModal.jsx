import React, { useState } from 'react';
import { X, Mail, Lock } from 'lucide-react';

export function AuthModal({ isOpen, onClose, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: email.split('@')[0] || 'User', email });
  };

  const handleDemoLogin = () => {
    onLogin({ name: 'Demo User', email: 'demo@internpulse.com' });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card animate-scale-up" style={{ maxWidth: '420px', padding: '40px' }}>
        <button className="close-btn" style={{ position: 'absolute', top: '16px', right: '16px' }} onClick={onClose}>
          <X size={20} />
        </button>

        <div className="auth-container">
          <div className="auth-header">
            <h2 className="modal-title" style={{ fontSize: '28px' }}>Welcome Back</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Log in to track your internships</p>
          </div>

          <button type="button" className="google-auth-btn" onClick={handleDemoLogin}>
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="auth-divider">or log in with email</div>

          <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="search-box">
              <Mail size={18} className="search-icon" />
              <input 
                type="email" 
                className="form-input search-input" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="search-box">
              <Lock size={18} className="search-icon" />
              <input 
                type="password" 
                className="form-input search-input" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
              Sign In
            </button>
          </form>

          <button 
            type="button" 
            onClick={handleDemoLogin} 
            style={{ color: 'var(--primary-color)', fontSize: '14px', fontWeight: '600' }}
          >
            Try Demo Account
          </button>
        </div>
      </div>
    </div>
  );
}
