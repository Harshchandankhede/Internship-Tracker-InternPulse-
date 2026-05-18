import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

export function AddEditModal({ isOpen, onClose, onSave, editingInternship }) {
  const [formData, setFormData] = useState({
    company: '',
    domain: '',
    role: '',
    location: '',
    stipend: '',
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0],
    deadline: '',
    link: ''
  });

  useEffect(() => {
    if (editingInternship) {
      setFormData({
        ...editingInternship,
        stipend: editingInternship.stipend || ''
      });
    } else {
      setFormData({
        company: '',
        domain: '',
        role: '',
        location: '',
        stipend: '',
        status: 'Applied',
        appliedDate: new Date().toISOString().split('T')[0],
        deadline: '',
        link: ''
      });
    }
  }, [editingInternship, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      stipend: formData.stipend ? Number(formData.stipend) : 0
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card animate-scale-up">
        <div className="modal-header">
          <h2 className="modal-title">
            {editingInternship ? 'Edit Application' : 'Add New Application'}
          </h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label">Company Name *</label>
              <input 
                type="text" 
                className="form-input" 
                name="company" 
                value={formData.company} 
                onChange={handleChange} 
                required 
                placeholder="e.g. Google"
              />
            </div>
            
            <div className="form-group full-width">
              <label className="form-label">Role *</label>
              <input 
                type="text" 
                className="form-input" 
                name="role" 
                value={formData.role} 
                onChange={handleChange} 
                required 
                placeholder="e.g. Software Engineering Intern"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input 
                type="text" 
                className="form-input" 
                name="location" 
                value={formData.location} 
                onChange={handleChange} 
                placeholder="e.g. Remote, San Francisco"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company Domain (for logo)</label>
              <input 
                type="text" 
                className="form-input" 
                name="domain" 
                value={formData.domain} 
                onChange={handleChange} 
                placeholder="e.g. google.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Stipend ($/mo)</label>
              <input 
                type="number" 
                className="form-input" 
                name="stipend" 
                value={formData.stipend} 
                onChange={handleChange} 
                placeholder="e.g. 8000"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status *</label>
              <select 
                className="form-input" 
                name="status" 
                value={formData.status} 
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Applied Date</label>
              <input 
                type="date" 
                className="form-input" 
                name="appliedDate" 
                value={formData.appliedDate} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Deadline</label>
              <input 
                type="date" 
                className="form-input" 
                name="deadline" 
                value={formData.deadline} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="form-group full-width">
              <label className="form-label">Application Link</label>
              <input 
                type="url" 
                className="form-input" 
                name="link" 
                value={formData.link} 
                onChange={handleChange} 
                placeholder="https://careers..."
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Save size={18} />
              <span>Save Application</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
