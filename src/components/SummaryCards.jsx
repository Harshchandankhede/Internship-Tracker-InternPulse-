import React from 'react';
import { Send, Clock, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';

export function SummaryCards({ internships }) {
  const total = internships.length;
  const applied = internships.filter(i => i.status === 'Applied').length;
  const interviewing = internships.filter(i => i.status === 'Interviewing').length;
  const offered = internships.filter(i => i.status === 'Offered').length;
  const rejected = internships.filter(i => i.status === 'Rejected').length;

  const successRate = total > 0 ? ((offered / total) * 100).toFixed(0) : 0;

  const cards = [
    {
      label: 'Applied',
      value: applied,
      icon: Send,
      accent: '#0284c7',
      bg: 'rgba(2, 132, 199, 0.15)'
    },
    {
      label: 'Interviewing',
      value: interviewing,
      icon: Clock,
      accent: '#ca8a04',
      bg: 'rgba(202, 138, 4, 0.15)'
    },
    {
      label: 'Offers Received',
      value: offered,
      icon: CheckCircle2,
      accent: '#16a34a',
      bg: 'rgba(22, 163, 74, 0.15)'
    },
    {
      label: 'Archived / Rejected',
      value: rejected,
      icon: XCircle,
      accent: '#dc2626',
      bg: 'rgba(220, 38, 38, 0.15)'
    }
  ];

  return (
    <div className="summary-grid animate-fade-in">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={idx} 
            className="summary-card"
            style={{ '--card-accent': card.accent }}
          >
            <div className="summary-info">
              <span className="summary-label">{card.label}</span>
              <span className="summary-val">{card.value}</span>
            </div>
            <div className="summary-icon-wrap" style={{ background: card.bg, color: card.accent }}>
              <Icon size={28} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
