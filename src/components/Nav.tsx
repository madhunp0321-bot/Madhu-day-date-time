import React from 'react';

type Tab = { id: string; label: string; comp?: any };

export default function Nav({ tabs, active, onChange }: { tabs: Tab[]; active: string; onChange: (id: string) => void; }) {
  return (
    <nav aria-label="Primary">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`tab-btn ${active === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
