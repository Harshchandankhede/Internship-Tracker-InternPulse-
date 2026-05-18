import React from 'react';
import { Search, Plus, Filter, ArrowUpDown } from 'lucide-react';

export function FilterBar({ 
  search, 
  setSearch, 
  statusFilter, 
  setStatusFilter, 
  sortBy, 
  setSortBy, 
  onAddClick, 
  counts 
}) {
  const statuses = [
    { label: 'All Applications', value: 'All', count: counts.all },
    { label: 'Applied', value: 'Applied', count: counts.applied },
    { label: 'Interviewing', value: 'Interviewing', count: counts.interviewing },
    { label: 'Offered', value: 'Offered', count: counts.offered },
    { label: 'Rejected', value: 'Rejected', count: counts.rejected }
  ];

  return (
    <div className="filter-bar animate-fade-in">
      <div className="filter-controls">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search company, role, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="action-controls">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ArrowUpDown size={16} style={{ color: 'var(--text-muted)' }} />
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              title="Sort Applications"
            >
              <option value="deadline">Deadline (Closest)</option>
              <option value="stipend">Stipend (Highest)</option>
              <option value="appliedDate">Applied Date (Newest)</option>
              <option value="company">Company (A-Z)</option>
            </select>
          </div>

          <button onClick={onAddClick} className="btn-primary">
            <Plus size={18} />
            <span>Add Internship</span>
          </button>
        </div>
      </div>

      <div className="status-tabs">
        {statuses.map((tab) => (
          <button
            key={tab.value}
            className={`status-tab ${statusFilter === tab.value ? 'active' : ''}`}
            onClick={() => setStatusFilter(tab.value)}
          >
            <span>{tab.label}</span>
            <span className="tab-badge">{tab.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
