import React, { useRef, useState } from 'react';

export default function Timers() {
  const [swDisplay, setSwDisplay] = useState('00:00:00.0');
  const swRef = useRef<any>({ start: 0, elapsed: 0, id: null });

  function formatMs(ms: number){
    const h = Math.floor(ms/3600000);
    const m = Math.floor((ms%3600000)/60000);
    const s = Math.floor((ms%60000)/1000);
    const tenths = Math.floor((ms%1000)/100);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${tenths}`;
  }

  function swStart(){
    if (swRef.current.id) return;
    swRef.current.start = Date.now() - swRef.current.elapsed;
    swRef.current.id = setInterval(() => {
      swRef.current.elapsed = Date.now() - swRef.current.start;
      setSwDisplay(formatMs(swRef.current.elapsed));
    }, 100);
  }
  function swStop(){ clearInterval(swRef.current.id); swRef.current.id = null; }
  function swReset(){ swStop(); swRef.current.elapsed = 0; setSwDisplay('00:00:00.0'); }

  const [cdInput, setCdInput] = useState('');
  const [cdDisplay, setCdDisplay] = useState('00:00');
  const cdRef = useRef<any>({ remaining: 0, id: null });

  function formatSecs(secs: number){ const m = Math.floor(secs/60); const s = secs%60; return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; }

  function cdStart(){
    const secs = Math.max(0, Math.floor(Number(cdInput) || 0));
    if (secs <= 0) return;
    cdRef.current.remaining = secs;
    setCdDisplay(formatSecs(cdRef.current.remaining));
    clearInterval(cdRef.current.id);
    cdRef.current.id = setInterval(() => {
      cdRef.current.remaining--;
      setCdDisplay(formatSecs(cdRef.current.remaining));
      if (cdRef.current.remaining <= 0){
        clearInterval(cdRef.current.id);
        cdRef.current.id = null;
        alert('Countdown finished');
      }
    }, 1000);
  }
  function cdStop(){ clearInterval(cdRef.current.id); cdRef.current.id = null; }
  function cdReset(){ cdStop(); cdRef.current.remaining = 0; setCdDisplay('00:00'); }

  const [alarmTime, setAlarmTime] = useState('');
  const alarmRef = useRef<any>(null);

  function setAlarm(){
    if (!alarmTime) return alert('Pick a time');
    if (alarmRef.current) clearInterval(alarmRef.current);
    alarmRef.current = setInterval(() => {
      const now = new Date();
      const hhmm = now.toTimeString().slice(0,5);
      if (hhmm === alarmTime) {
        alert('Alarm ringing!');
        clearInterval(alarmRef.current);
        alarmRef.current = null;
      }
    }, 1000);
    alert(`Alarm set for ${alarmTime}`);
  }
  function clearAlarm(){ if (alarmRef.current) clearInterval(alarmRef.current); alarmRef.current = null; setAlarmTime(''); }

  return (
    <div>
      <h2>Timers</h2>
      <div className="grid">
        <div className="card">
          <h3>Stopwatch</h3>
          <div style={{ fontSize: 20 }}>{swDisplay}</div>
          <div className="control-row">
            <button className="tab-btn small" onClick={swStart}>Start</button>
            <button className="tab-btn small" onClick={swStop}>Stop</button>
            <button className="tab-btn small" onClick={swReset}>Reset</button>
          </div>
        </div>
        <div className="card">
          <h3>Countdown</h3>
          <input value={cdInput} onChange={e => setCdInput(e.target.value)} className="input small" placeholder="seconds" />
          <div style={{ marginTop: 8, fontSize: 18 }}>{cdDisplay}</div>
          <div className="control-row">
            <button className="tab-btn small" onClick={cdStart}>Start</button>
            <button className="tab-btn small" onClick={cdStop}>Stop</button>
            <button className="tab-btn small" onClick={cdReset}>Reset</button>
          </div>
        </div>
        <div className="card">
          <h3>Alarm</h3>
          <input type="time" value={alarmTime} onChange={e => setAlarmTime(e.target.value)} className="input small" />
          <div className="control-row">
            <button className="tab-btn small" onClick={setAlarm}>Set Alarm</button>
            <button className="tab-btn small" onClick={clearAlarm}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  );
}
