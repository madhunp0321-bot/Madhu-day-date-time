import React, { useEffect, useState } from 'react';

type Config = any;

export default function Weather({ config }: { config: Config }) {
  const defaultLat = config.default?.latitude ?? 40.7128;
  const defaultLon = config.default?.longitude ?? -74.0060;
  const [lat, setLat] = useState<number | string>(defaultLat);
  const [lon, setLon] = useState<number | string>(defaultLon);
  const [data, setData] = useState<any | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { load(); }, []);

  async function load() {
    setErr(null);
    setData(null);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,moon_phase&timezone=auto`;
      const r = await fetch(url);
      if (!r.ok) throw new Error('Weather provider error');
      const j = await r.json();
      setData(j);
    } catch (e: any) {
      setErr(e.message);
    }
  }

  function formatMoonPhase(v: number | null | undefined) {
    if (v === null || v === undefined) return 'n/a';
    if (v === 0) return 'New Moon';
    if (v < 0.25) return 'Waxing Crescent';
    if (v === 0.25) return 'First Quarter';
    if (v < 0.5) return 'Waxing Gibbous';
    if (v === 0.5) return 'Full Moon';
    if (v < 0.75) return 'Waning Gibbous';
    if (v === 0.75) return 'Last Quarter';
    return 'Waning Crescent';
  }

  return (
    <div>
      <h2>Weather</h2>
      <div className="control-row">
        <label className="small">Lat <input className="input small" value={lat} onChange={e => setLat(e.target.value)} /></label>
        <label className="small">Lon <input className="input small" value={lon} onChange={e => setLon(e.target.value)} /></label>
        <button className="tab-btn small" onClick={load}>Refresh</button>
      </div>
      <div style={{ marginTop: 12 }}>
        {err && <div className="small">Error: {err}</div>}
        {!data && !err && <div className="small">Loading weather...</div>}
        {data && (
          <div>
            <div><strong>Location:</strong> {Number(lat).toFixed(4)}, {Number(lon).toFixed(4)}</div>
            <div style={{ marginTop: 8 }}><strong>Current:</strong> {data.current_weather?.temperature ?? 'n/a'}° — wind {data.current_weather?.windspeed ?? 'n/a'} km/h</div>
            {data.daily && (
              <>
                <div className="small" style={{ marginTop: 6 }}>
                  Sunrise: {new Date(data.daily.sunrise[0]).toLocaleTimeString()} • Sunset: {new Date(data.daily.sunset[0]).toLocaleTimeString()} • Moon: {formatMoonPhase(data.daily.moon_phase[0])}
                </div>
                <div style={{ marginTop: 8 }}>
                  <div className="grid">
                    {data.daily.time.map((t: string, i: number) => (
                      <div className="card small" key={t}>
                        <strong>{new Date(t).toLocaleDateString()}</strong>
                        <div>Max: {data.daily.temperature_2m_max[i]}°</div>
                        <div>Min: {data.daily.temperature_2m_min[i]}°</div>
                        <div className="small">Moon: {formatMoonPhase(data.daily.moon_phase[i])}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
