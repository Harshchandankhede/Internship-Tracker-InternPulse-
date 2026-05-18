import React, { useState } from 'react';
import { MapPin, DollarSign, Calendar, ExternalLink, FileText, Edit2, Trash2, Clock } from 'lucide-react';

export function InternshipCard({ 
  internship, 
  onEdit, 
  onDelete, 
  onNotes, 
  onChangeStatus 
}) {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  const getStatusClass = (status) => {
    switch (status) {
      case 'Applied': return 'status-applied';
      case 'Interviewing': return 'status-interviewing';
      case 'Offered': return 'status-offered';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  const getDaysLeft = (deadline) => {
    if (!deadline) return null;
    const diff = new Date(deadline) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const daysLeft = getDaysLeft(internship.deadline);
  
  // Safe URL generation
  const logoUrl = internship.domain 
    ? `https://logo.clearbit.com/${internship.domain}` 
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(internship.company)}&background=random&color=fff`;

  return (
    <div className="internship-card animate-scale-up">
      <div className="card-header">
        <div className="company-info">
          <img 
            src={logoUrl} 
            alt={`${internship.company} logo`} 
            className="company-logo"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(internship.company)}&background=random&color=fff`;
            }}
          />
          <div className="company-details">
            <h3 className="company-name">{internship.company}</h3>
            <p className="role-title">{internship.role}</p>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div 
            className={`status-badge ${getStatusClass(internship.status)}`}
            onClick={() => setShowStatusMenu(!showStatusMenu)}
          >
            <span>{internship.status}</span>
          </div>

          {showStatusMenu && (
            <>
              <div 
                style={{ position: 'fixed', inset: 0, zIndex: 20 }} 
                onClick={() => setShowStatusMenu(false)}
              />
              <div className="status-dropdown-menu">
                {['Applied', 'Interviewing', 'Offered', 'Rejected'].map(status => (
                  <button 
                    key={status} 
                    className="status-option"
                    onClick={() => {
                      onChangeStatus(internship.id, status);
                      setShowStatusMenu(false);
                    }}
                  >
                    <div className={`status-badge ${getStatusClass(status)}`} style={{ padding: '2px 8px', fontSize: '11px', width: '100%', textAlign: 'center' }}>
                      {status}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="card-meta">
        <div className="meta-item">
          <MapPin className="meta-icon" />
          <span title={internship.location} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {internship.location}
          </span>
        </div>
        <div className="meta-item">
          <DollarSign className="meta-icon" />
          <span className="stipend-val">
            {internship.stipend ? `$${internship.stipend.toLocaleString()} / mo` : 'Unpaid'}
          </span>
        </div>
        <div className="meta-item">
          <Calendar className="meta-icon" />
          <span>Applied: {new Date(internship.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
        <div className="meta-item">
          <Clock className="meta-icon" />
          <span className={daysLeft !== null && daysLeft <= 7 && daysLeft > 0 ? 'deadline-urgent' : ''}>
            {daysLeft !== null 
              ? daysLeft < 0 ? 'Deadline Passed' : `Ends in ${daysLeft}d` 
              : 'No Deadline'}
          </span>
        </div>
      </div>

      <div className="card-footer">
        <button className="notes-btn" onClick={() => onNotes(internship)}>
          <FileText size={16} />
          <span>Notes ({internship.notes ? internship.notes.length : 0})</span>
        </button>

        <div className="card-actions">
          {internship.link && (
            <a 
              href={internship.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="action-btn"
              title="Application Link"
            >
              <ExternalLink size={16} />
            </a>
          )}
          <button className="action-btn" onClick={() => onEdit(internship)} title="Edit">
            <Edit2 size={16} />
          </button>
          <button className="action-btn delete" onClick={() => onDelete(internship.id)} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
