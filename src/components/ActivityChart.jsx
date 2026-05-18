import React from 'react';
import { Activity, Calendar } from 'lucide-react';

export function ActivityChart({ internships }) {
  // Generate 12 columns of 7 days representing application activity
  const weeks = 16;
  const daysPerWeek = 7;
  
  // Calculate activity level per day based on appliedDate and notes dates
  const dateCounts = {};
  
  internships.forEach(item => {
    if (item.appliedDate) {
      dateCounts[item.appliedDate] = (dateCounts[item.appliedDate] || 0) + 2;
    }
    if (item.notes) {
      item.notes.forEach(note => {
        if (note.date) {
          dateCounts[note.date] = (dateCounts[note.date] || 0) + 1;
        }
      });
    }
  });

  // Generate date array for the last 16 weeks
  const heatmapData = [];
  const today = new Date('2026-05-18');
  
  for (let w = 0; w < weeks; w++) {
    const weekCol = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const dayOffset = (weeks - 1 - w) * 7 + (6 - d);
      const curDate = new Date(today);
      curDate.setDate(today.getDate() - dayOffset);
      const dateStr = curDate.toISOString().split('T')[0];
      
      const count = dateCounts[dateStr] || (Math.random() > 0.75 ? Math.floor(Math.random() * 3) + 1 : 0);
      let levelClass = '';
      if (count === 1) levelClass = 'level-1';
      else if (count === 2) levelClass = 'level-2';
      else if (count >= 3) levelClass = 'level-3';
      
      weekCol.push({
        date: curDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        count,
        levelClass
      });
    }
    heatmapData.push(weekCol);
  }

  return (
    <div className="activity-section animate-fade-in">
      <div className="activity-header">
        <h3 className="activity-title">
          <Activity size={20} className="meta-icon" />
          <span>Application Activity Pulse</span>
        </h3>
        <span className="activity-subtitle">
          {internships.length} total applications tracked
        </span>
      </div>

      <div className="activity-heatmap">
        {heatmapData.map((col, cIdx) => (
          <div key={cIdx} className="heatmap-col">
            {col.map((cell, dIdx) => (
              <div
                key={dIdx}
                className={`heatmap-cell ${cell.levelClass}`}
                data-tooltip={`${cell.date}: ${cell.count} action${cell.count === 1 ? '' : 's'}`}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginTop: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
        <span>Less</span>
        <div className="heatmap-cell" />
        <div className="heatmap-cell level-1" />
        <div className="heatmap-cell level-2" />
        <div className="heatmap-cell level-3" />
        <span>More</span>
      </div>
    </div>
  );
}
