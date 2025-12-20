import React, { useState } from 'react';

export default function Calculators() {
  const [expr, setExpr] = useState('');
  const [res, setRes] = useState('');
  const [lenVal, setLenVal] = useState('');
  const [lenDir, setLenDir] = useState('m2ft');
  const [bmiW, setBmiW] = useState('');
  const [bmiH, setBmiH] = useState('');

  function evalExpr(){
    try {
      if (!/^[0-9+\-*/().\s%^]*$/.test(expr)) throw new Error('Invalid characters');
      const safe = expr.replace(/\^/g, '**');
      const r = eval(safe);
      setRes(String(r));
    } catch (e: any) {
      setRes('Error: ' + e.message);
    }
  }

  function convertLen(){
    const v = parseFloat(lenVal);
    if (isNaN(v)) { setRes('Provide a number'); return; }
    if (lenDir === 'm2ft') setRes(`${v} m = ${(v * 3.28084).toFixed(4)} ft`);
    else setRes(`${v} ft = ${(v / 3.28084).toFixed(4)} m`);
  }

  function calcBmi(){
    const w = parseFloat(bmiW), h = parseFloat(bmiH);
    if (!w || !h) { setRes('Provide weight (kg) and height (m)'); return; }
    const bmi = w / (h*h);
    let cls = 'Normal';
    if (bmi < 18.5) cls = 'Underweight';
    else if (bmi >= 25) cls = 'Overweight';
    setRes(`BMI: ${bmi.toFixed(2)} — ${cls}`);
  }

  return (
    <div>
      <h2>Calculators</h2>
      <div className="grid">
        <div className="card">
          <h3>Basic</h3>
          <input className="input small" value={expr} onChange={e => setExpr(e.target.value)} placeholder="(2+3)*4" />
          <div className="control-row">
            <button className="tab-btn small" onClick={evalExpr}>Evaluate</button>
          </div>
        </div>
        <div className="card">
          <h3>Length</h3>
          <input className="input small" value={lenVal} onChange={e => setLenVal(e.target.value)} placeholder="value" />
          <select className="input small" value={lenDir} onChange={e => setLenDir(e.target.value)}>
            <option value="m2ft">Meters → Feet</option>
            <option value="ft2m">Feet → Meters</option>
          </select>
          <div className="control-row">
            <button className="tab-btn small" onClick={convertLen}>Convert</button>
          </div>
        </div>
        <div className="card">
          <h3>BMI</h3>
          <input className="input small" value={bmiW} onChange={e => setBmiW(e.target.value)} placeholder="weight (kg)" />
          <input className="input small" value={bmiH} onChange={e => setBmiH(e.target.value)} placeholder="height (m)" />
          <div className="control-row">
            <button className="tab-btn small" onClick={calcBmi}>Calculate</button>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 12 }} className="card small">
        <strong>Result</strong>
        <div style={{ marginTop: 6 }}>{res}</div>
      </div>
    </div>
  );
}
