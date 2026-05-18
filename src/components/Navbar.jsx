import React from 'react';
import { Briefcase, Moon, Sun, LogIn, User, Sparkles } from 'lucide-react';

export function Navbar({ theme, toggleTheme, user, onOpenAuth }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <div className="logo-section">
          <div className="logo-icon">
            <Briefcase size={22} />
          </div>
          <span className="logo-text">InternPulse</span>
          <div className="tab-badge" style={{ background: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px' }}>
            <Sparkles size={14} /> Next-Gen Pro
          </div>
        </div>

        <div className="nav-actions">
          <button 
            onClick={toggleTheme} 
            className="btn-icon" 
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user ? (
            <button onClick={onOpenAuth} className="user-profile-btn" title="View Profile / Account">
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <span>{user.name}</span>
            </button>
          ) : (
            <button onClick={onOpenAuth} className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>
              <LogIn size={16} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
