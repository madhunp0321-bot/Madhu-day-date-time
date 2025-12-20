import React, { useEffect, useState } from 'react';

export default function Space({ config }: { config: any }) {
  const defaultLat = config.default?.latitude ?? 40.7128;
  const defaultLon = config.default?.longitude ?? -74.0060;
  const [lat, setLat] = useState<number | string>(defaultLat);
  const [lon, setLon] = useState<number | string>(defaultLon);
  const [sunData, setSunData] = useState<any | null>(null);
  const [iss, setIss] = useState<any | null>(null);
  const [planets, setPlanets] = useState<any[]>([]);

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const sunRes = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&formatted=0`);
      const sunJson = await sunRes.json();
      setSunData(sunJson.results);
    } catch{}
    try {
      const issRes = await fetch('http://api.open-notify.org/iss-now.json');
      const issJson = await issRes.json();
      setIss(issJson.iss_position);
    } catch {}
    try {
      const pRes = await fetch('https://api.le-systeme-solaire.net/rest/bodies/?filter[]=isPlanet,neq,false');
      const pJson = await pRes.json();
      setPlanets(pJson.bodies?.slice(0,8).map((p: any) => ({ name: p.englishName, gravity: p.gravity })) || []);
    } catch {}
  }

  return (
    <div>
      <h2>Sun, Moon & Space</h2>
      <div className="control-row">
        <label className="small">Lat <input className="input small" value={lat} onChange={e => setLat(e.target.value)} /></label>
        <label className="small">Lon <input className="input small" value={lon} onChange={e => setLon(e.target.value)} /></label>
        <button className="tab-btn small" onClick={load}>Refresh</button>
      </div>
      <div style={{ marginTop: 12 }}>
        {sunData && <div className="small">Sunrise: {new Date(sunData.sunrise).toLocaleString()} • Sunset: {new Date(sunData.sunset).toLocaleString()}</div>}
        {iss ? (
          <div style={{ marginTop: 8 }}>
            <strong>ISS</strong>
            <div className="small">Lat: {iss.latitude} • Lon: {iss.longitude}</div>
            <div><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps?q=${iss.latitude},${iss.longitude}`}>View on map</a></div>
          </div>
        ) : <div className="small">ISS position unavailable</div>}
        {planets.length > 0 && (
          <div style={{ marginTop: 8 }}>
            <strong>Planets (sample)</strong>
            <ul className="item-list small">{planets.map(p => <li key={p.name}><strong>{p.name}</strong> • gravity: {p.gravity}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
