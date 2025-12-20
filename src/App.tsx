import React, { Suspense, useEffect, useState } from 'react';
import Nav from './components/Nav';
import configExample from './config.example.json';

const News = React.lazy(() => import('./tabs/news/News'));
const WorldClock = React.lazy(() => import('./tabs/world-clock/WorldClock'));
const TimeZones = React.lazy(() => import('./tabs/timezones/TimeZones'));
const CalendarTab = React.lazy(() => import('./tabs/calendar/Calendar'));
const Weather = React.lazy(() => import('./tabs/weather/Weather'));
const Space = React.lazy(() => import('./tabs/space/Space'));
const Timers = React.lazy(() => import('./tabs/timers/Timers'));
const Calculators = React.lazy(() => import('./tabs/calculators/Calculators'));

const TABS = [
  { id: 'news', label: 'News', comp: News },
  { id: 'world-clock', label: 'World Clock', comp: WorldClock },
  { id: 'timezones', label: 'Time Zones', comp: TimeZones },
  { id: 'calendar', label: 'Calendar', comp: CalendarTab },
  { id: 'weather', label: 'Weather', comp: Weather },
  { id: 'space', label: 'Sun, Moon & Space', comp: Space },
  { id: 'timers', label: 'Timers', comp: Timers },
  { id: 'calculators', label: 'Calculators', comp: Calculators }
];

export default function App() {
  const [active, setActive] = useState(TABS[0].id);
  const [config, setConfig] = useState<any>(configExample);

  useEffect(() => {
    fetch('/src/config.json').then(r => {
      if (!r.ok) return null;
      return r.json();
    }).then(json => {
      if (json) setConfig(prev => ({ ...prev, ...json }));
    }).catch(() => {});
    document.title = config.appTitle || 'Madhu Day Date Time';
  }, []);

  const ActiveComp = TABS.find(t => t.id === active)!.comp;

  return (
    <div className="app-root">
      <header>
        <h1>{config.appTitle || 'Madhu Day Date Time'}</h1>
        <Nav tabs={TABS} active={active} onChange={setActive} />
      </header>
      <main>
        <Suspense fallback={<div className="card">Loading tab...</div>}>
          <div className="tab-container card">
            <ActiveComp config={config} />
          </div>
        </Suspense>
      </main>
      <footer>
        <small>Built with free APIs • Modular React + Vite + TypeScript</small>
      </footer>
    </div>
  );
}
