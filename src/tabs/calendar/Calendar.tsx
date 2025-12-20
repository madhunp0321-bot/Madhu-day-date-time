import React, { useEffect, useState } from 'react';

export default function Calendar({ config }: { config: any }) {
  const defaultCountry = config.calendar?.countryCode ?? config.default?.countryCode ?? 'US';
  const [country, setCountry] = useState<string>(defaultCountry);
  const today = new Date();
  const [year, setYear] = useState<number>(today.getFullYear());
  const [month, setMonth] = useState<number>(today.getMonth());
  const [holidays, setHolidays] = useState<any[]>([]);

  useEffect(() => { fetchHolidays(year, country); }, [year, country]);

  async function fetchHolidays(y: number, cc: string) {
    try {
      const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${y}/${cc}`);
      if (!res.ok) { setHolidays([]); return; }
      setHolidays(await res.json());
    } catch {
      setHolidays([]);
    }
  }

  function buildDays() {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const days = [] as any[];
    for (let i = 1; i <= last.getDate(); i++) {
      const key = `${year}-${String(month+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`;
      const hol = holidays.find(h => h.date === key);
      days.push({ day: i, holiday: hol?.localName || null, isToday: new Date().toDateString() === new Date(year, month, i).toDateString() });
    }
    return days;
  }

  const days = buildDays();

  return (
    <div>
      <h2>Calendar</h2>
      <div className="control-row">
        <button className="tab-btn small" onClick={() => { let m = month-1, y=year; if (m<0){ m=11; y--; } setMonth(m); setYear(y); }}>Prev</button>
        <button className="tab-btn small" onClick={() => { let m = month+1, y=year; if (m>11){ m=0; y++; } setMonth(m); setYear(y); }}>Next</button>
        <select className="input small" value={country} onChange={e => setCountry(e.target.value)}>
          <option value="US">United States (US)</option>
          <option value="GB">United Kingdom (GB)</option>
          <option value="IN">India (IN)</option>
          <option value="CA">Canada (CA)</option>
          <option value="AU">Australia (AU)</option>
        </select>
      </div>

      <div style={{ marginTop: 12 }}>
        <h3>{new Date(year, month, 1).toLocaleString(undefined, { month: 'long' })} {year}</h3>
        <div className="grid">
          {days.map(d => (
            <div key={d.day} className="card small" style={{ padding: 8 }}>
              <div style={{ fontWeight: 600 }}>{d.day}{d.isToday ? ' (today)' : ''}</div>
              {d.holiday && <div className="small" style={{ marginTop: 6, color: '#8b1f1f' }}>{d.holiday}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
