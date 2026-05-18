import React, { useState } from 'react';
import { X, Send, Trash2 } from 'lucide-react';

export function NotesModal({ isOpen, onClose, internship, onSaveNote, onDeleteNote }) {
  const [newNote, setNewNote] = useState('');

  if (!isOpen || !internship) return null;

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    
    onSaveNote(internship.id, {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      text: newNote.trim()
    });
    setNewNote('');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card animate-scale-up" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Application Notes</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
              {internship.company} - {internship.role}
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="notes-timeline">
          {!internship.notes || internship.notes.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 20px', background: 'transparent', border: 'none' }}>
              <p className="empty-desc">No notes yet. Add your first update!</p>
            </div>
          ) : (
            internship.notes.map((note) => (
              <div key={note.id} className="note-item">
                <div className="note-header">
                  <span className="note-date">
                    {new Date(note.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <button 
                    className="note-del-btn" 
                    onClick={() => onDeleteNote(internship.id, note.id)}
                    title="Delete note"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p className="note-text">{note.text}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleAddNote} className="add-note-box">
          <input 
            type="text"
            className="form-input add-note-input"
            placeholder="Add an update (e.g. Cleared round 1)"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ padding: '12px 16px' }} disabled={!newNote.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
