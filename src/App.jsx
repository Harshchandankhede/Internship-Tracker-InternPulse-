import React, { useState, useEffect, useMemo } from 'react';
import { initialInternships } from './data/mockData';
import { Navbar } from './components/Navbar';
import { SummaryCards } from './components/SummaryCards';
import { ActivityChart } from './components/ActivityChart';
import { FilterBar } from './components/FilterBar';
import { InternshipCard } from './components/InternshipCard';
import { AddEditModal } from './components/AddEditModal';
import { NotesModal } from './components/NotesModal';
import { AuthModal } from './components/AuthModal';
import './App.css';

function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // User state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Internships state
  const [internships, setInternships] = useState(() => {
    const saved = localStorage.getItem('internships');
    return saved ? JSON.parse(saved) : initialInternships;
  });

  // UI state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('deadline');
  
  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [activeInternship, setActiveInternship] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Effects for persistence and side effects
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('internships', JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Handlers
  const handleSaveInternship = (internshipData) => {
    if (editingInternship) {
      setInternships(prev => prev.map(i => i.id === editingInternship.id ? { ...internshipData, id: editingInternship.id, notes: editingInternship.notes } : i));
    } else {
      setInternships(prev => [{ ...internshipData, id: Date.now().toString(), notes: [] }, ...prev]);
    }
    setIsAddEditOpen(false);
    setEditingInternship(null);
  };

  const handleDeleteInternship = (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setInternships(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleChangeStatus = (id, newStatus) => {
    setInternships(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
  };

  const handleSaveNote = (internshipId, note) => {
    setInternships(prev => prev.map(i => {
      if (i.id === internshipId) {
        return { ...i, notes: [...(i.notes || []), note] };
      }
      return i;
    }));
    // Update active internship for the modal
    setActiveInternship(prev => ({ ...prev, notes: [...(prev.notes || []), note] }));
  };

  const handleDeleteNote = (internshipId, noteId) => {
    setInternships(prev => prev.map(i => {
      if (i.id === internshipId) {
        return { ...i, notes: (i.notes || []).filter(n => n.id !== noteId) };
      }
      return i;
    }));
    // Update active internship for the modal
    setActiveInternship(prev => ({ ...prev, notes: (prev.notes || []).filter(n => n.id !== noteId) }));
  };

  // Derived state
  const counts = useMemo(() => ({
    all: internships.length,
    applied: internships.filter(i => i.status === 'Applied').length,
    interviewing: internships.filter(i => i.status === 'Interviewing').length,
    offered: internships.filter(i => i.status === 'Offered').length,
    rejected: internships.filter(i => i.status === 'Rejected').length,
  }), [internships]);

  const filteredAndSortedInternships = useMemo(() => {
    let result = internships;

    // Filter by search
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(i => 
        i.company.toLowerCase().includes(lowerSearch) ||
        i.role.toLowerCase().includes(lowerSearch) ||
        (i.location && i.location.toLowerCase().includes(lowerSearch))
      );
    }

    // Filter by status
    if (statusFilter !== 'All') {
      result = result.filter(i => i.status === statusFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'deadline') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      }
      if (sortBy === 'stipend') {
        return (b.stipend || 0) - (a.stipend || 0);
      }
      if (sortBy === 'appliedDate') {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      }
      if (sortBy === 'company') {
        return a.company.localeCompare(b.company);
      }
      return 0;
    });

    return result;
  }, [internships, search, statusFilter, sortBy]);

  return (
    <div className="app-container">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        user={user} 
        onOpenAuth={() => setIsAuthOpen(true)} 
      />

      <main className="container main-content">
        <SummaryCards internships={internships} />
        
        <ActivityChart internships={internships} />

        <FilterBar 
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onAddClick={() => { setEditingInternship(null); setIsAddEditOpen(true); }}
          counts={counts}
        />

        {filteredAndSortedInternships.length > 0 ? (
          <div className="internships-grid">
            {filteredAndSortedInternships.map(internship => (
              <InternshipCard 
                key={internship.id}
                internship={internship}
                onEdit={(item) => { setEditingInternship(item); setIsAddEditOpen(true); }}
                onDelete={handleDeleteInternship}
                onNotes={(item) => { setActiveInternship(item); setIsNotesOpen(true); }}
                onChangeStatus={handleChangeStatus}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state animate-fade-in">
            <div className="empty-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <h3 className="empty-title">No applications found</h3>
            <p className="empty-desc">
              We couldn't find any internships matching your current filters. Try adjusting your search or add a new application.
            </p>
            <button className="btn-primary" onClick={() => { setEditingInternship(null); setIsAddEditOpen(true); }}>
              Add New Application
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <AddEditModal 
        isOpen={isAddEditOpen} 
        onClose={() => { setIsAddEditOpen(false); setEditingInternship(null); }}
        onSave={handleSaveInternship}
        editingInternship={editingInternship}
      />

      <NotesModal 
        isOpen={isNotesOpen}
        onClose={() => { setIsNotesOpen(false); setActiveInternship(null); }}
        internship={activeInternship}
        onSaveNote={handleSaveNote}
        onDeleteNote={handleDeleteNote}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(userData) => { setUser(userData); setIsAuthOpen(false); }}
      />
    </div>
  );
}

export default App;
