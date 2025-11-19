import React from "react";

export default function PreferencesForm({ prefs, setPrefs, onSuggest }) {
  const toggle = name => {
    setPrefs(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="prefs-card">
      <h3>Choose preferences</h3>

      <div className="row">
        <label className="switch">
          <input type="checkbox" checked={prefs.ev} onChange={() => toggle("ev")} />
          <span /> EV
        </label>

        <label className="switch">
          <input type="checkbox" checked={prefs.nearExit} onChange={() => toggle("nearExit")} />
          <span /> Near Exit
        </label>
      </div>

      <div className="row">
        <label className="switch">
          <input type="checkbox" checked={prefs.shade} onChange={() => toggle("shade")} />
          <span /> Shade
        </label>

        <label className="switch">
          <input type="checkbox" checked={prefs.compact} onChange={() => toggle("compact")} />
          <span /> Compact
        </label>
      </div>

      <div style={{ marginTop: 12 }}>
        <label style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
          <input type="checkbox" checked={prefs.strongEv} onChange={() => toggle("strongEv")} />
          <span>Require EV (strong)</span>
        </label>
      </div>

      <div className="action-row">
        <button className="suggest-btn" onClick={onSuggest}>Suggest Slot</button>
      </div>

      <style>{`
        .prefs-card { background: rgba(255,255,255,0.02); padding: 14px; border-radius: 12px; color: #fff; box-shadow: 0 8px 18px rgba(0,0,0,0.35); }
        .prefs-card h3 { margin: 0 0 10px 0; font-size: 16px; }
        .row { display:flex; gap:12px; margin-bottom:8px; }
        .switch { display:flex; align-items:center; gap:8px; background: rgba(255,255,255,0.03); padding:8px 10px; border-radius:8px; cursor:pointer; }
        .switch input { width: 16px; height:16px; }
        .action-row { display:flex; justify-content:flex-end; margin-top:10px; }
        .suggest-btn { background: linear-gradient(90deg,#6ee7b7,#60a5fa); border: none; padding: 8px 14px; border-radius: 10px; cursor:pointer; font-weight:700; color:#063; }
        @media (max-width:520px){ .row{flex-direction:column;} .action-row{justify-content:center;} }
      `}</style>
    </div>
  );
}