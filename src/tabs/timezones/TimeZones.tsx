import React, { useEffect, useState } from 'react';

export default function TimeZones({ config }: { config: any }) {
  const [tzs, setTzs] = useState<string[]>([]);
  const [filter, setFilter] = useState<string>('');

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const res = await fetch('http://worldtimeapi.org/api/timezone');
      if (!res.ok) throw new Error('Failed');
      const arr = await res.json();
      setTzs(arr);
    } catch {
      setTzs(['UTC','Europe/London','America/New_York','Asia/Kolkata','Asia/Tokyo']);
    }
  }

  const filtered = filter ? tzs.filter(t => t.toLowerCase().includes(filter.toLowerCase())) : tzs;

  return (
    <div>
      <h2>Time Zones</h2>
      <div className="control-row">
        <input className="input" placeholder="Filter (e.g. Europe)" value={filter} onChange={e => setFilter(e.target.value)} />
        <button className="tab-btn small" onClick={load}>Refresh</button>
      </div>
      <div style={{ marginTop: 12 }}>
        <div className="grid">
          {filtered.map(tz => (
            <div key={tz} className="card small">
              <strong>{tz}</strong>
              <div className="tz-time">{new Date().toLocaleTimeString(undefined, { timeZone: tz })}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
