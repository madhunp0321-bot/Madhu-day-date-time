import React, { useEffect, useState } from 'react';

const COMMON_TZ = ['UTC','Europe/London','America/New_York','Asia/Kolkata','Asia/Tokyo'];

export default function WorldClock({ config }: { config: any }) {
  const defaultTz = config.default?.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [tzList, setTzList] = useState<string[]>(COMMON_TZ);
  const [tz, setTz] = useState<string>(defaultTz);
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    fetch('http://worldtimeapi.org/api/timezone').then(r => r.ok ? r.json() : null).then(j => {
      if (j && Array.isArray(j)) setTzList(j);
    }).catch(()=>{});
  }, []);

  useEffect(() => {
    function tick() {
      try {
        setTime(new Date().toLocaleTimeString(undefined, { timeZone: tz }));
      } catch (e) {
        setTime('n/a');
      }
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);

  return (
    <div>
      <h2>World Clock</h2>
      <div className="control-row">
        <select className="input" value={tz} onChange={e => setTz(e.target.value)}>
          {tzList.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button className="tab-btn small" onClick={() => setTime(new Date().toLocaleTimeString(undefined, { timeZone: tz }))}>Show Now</button>
      </div>
      <div className="card small" style={{ marginTop: 12 }}>
        <strong>{tz}</strong>
        <div style={{ fontSize: 20, marginTop: 6 }}>{time}</div>
        <div className="small" style={{ marginTop: 6 }}>{new Date().toLocaleDateString(undefined, { timeZone: tz })}</div>
      </div>
    </div>
  );
}
