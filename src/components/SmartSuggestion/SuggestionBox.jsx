import React, { useEffect, useState } from "react";
import defaultSlots from "./slots.json";
import { loadSlots, saveSlots, suggestSlot } from "./utils";
import PreferencesForm from "./PreferencesForm";

export default function SuggestionBox({ onSlotClaim }) {
  const [slots, setSlots] = useState([]);
  const [prefs, setPrefs] = useState({
    ev: false, nearExit: false, shade: false, compact: false,
    strongEv: false
  });
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loaded = loadSlots(defaultSlots);
    setSlots(loaded);
  }, []);

  useEffect(() => {
    saveSlots(slots);
  }, [slots]);

  function handleSuggest() {
    setMessage("");
    const strong = [];
    if (prefs.strongEv && prefs.ev) strong.push("ev");

    const optional = [];
    if (prefs.nearExit) optional.push("nearExit");
    if (prefs.shade) optional.push("shade");
    if (prefs.compact) optional.push("compact");
    if (prefs.ev && !prefs.strongEv) optional.push("ev");

    const slot = suggestSlot(slots, strong, optional);
    if (!slot) {
      setResult(null);
      setMessage("No empty slots available.");
      return;
    }
    setResult(slot);
    setMessage(`Suggested: ${slot.label}`);
  }

  function claimSlot(slotId) {
    const updated = slots.map(s => s.id === slotId ? { ...s, status: "reserved" } : s);
    setSlots(updated);
    setMessage("Slot reserved locally.");
    if (onSlotClaim) onSlotClaim(slotId);
  }

  const preview = slots.slice(0,6);

  return (
    <div className="container">
      <div className="card">
        <div className="left">
          <h2>Smart Slot Suggestion</h2>
          <p className="muted">Quickly find the best slot according to your needs. Local only.</p>

          <div style={{ marginTop: 12 }}>
            <PreferencesForm prefs={prefs} setPrefs={setPrefs} onSuggest={handleSuggest} />
          </div>

          <div className="result">
            { result ? (
              <>
                <div className="slot-pill">{result.label}</div>
                <div style={{ marginTop:8 }}>
                  <button className="claim" onClick={() => claimSlot(result.id)}>Reserve</button>
                </div>
              </>
            ) : (
              <div className="no-result">{message || "Choose preferences then hit Suggest."}</div>
            )}
          </div>
        </div>

        <div className="right">
          <div className="preview-title">Slots preview</div>
          <div className="preview-grid">
            {preview.map(s => (
              <div key={s.id} className={`slot small ${s.status}`}>
                <div className="label">{s.label}</div>
                <div className="t">{s.tags.join(", ")}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .container { padding: 18px; max-width: 980px; margin: 20px auto; }
        .card { display:flex; gap:18px; background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02)); border-radius: 14px; padding: 18px; box-shadow: 0 10px 30px rgba(0,0,0,0.45); color: #fff; backdrop-filter: blur(6px); }
        .left{ flex:2; }
        .right{ width: 240px; }
        h2{ margin:0 0 6px 0; font-size:20px; }
        .muted{ color: rgba(255,255,255,0.75); font-size:13px; margin:0; }
        .result{ margin-top:14px; }
        .slot-pill{ display:inline-block; background: rgba(0,0,0,0.45); padding:10px 14px; border-radius:10px; font-weight:700; letter-spacing:0.6px; }
        .claim{ margin-top:6px; padding:8px 12px; border-radius:8px; border:none; cursor:pointer; background: linear-gradient(90deg,#ffd86b,#ff7eb3); color:#222; font-weight:700; }
        .no-result{ color:rgba(255,255,255,0.7); padding:8px 0; }

        .preview-title{ font-size:13px; color:rgba(255,255,255,0.8); margin-bottom:8px; }
        .preview-grid{ display:grid; grid-template-columns: repeat(2, 1fr); gap:8px; }
        .slot.small{ padding:8px; border-radius:8px; color:#111; font-weight:700; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; min-height:56px; }
        .slot.small .label{ font-size:14px; }
        .slot.small .t{ font-size:11px; margin-top:6px; color:rgba(0,0,0,0.6); font-weight:600; }

        /* statuses */
        .slot.empty{ background: linear-gradient(180deg,#e8ffef,#ccffe0); }
        .slot.occupied{ background: linear-gradient(180deg,#ffd6d6,#ffb3b3); }
        .slot.reserved{ background: linear-gradient(180deg,#f0f0f0,#e6e6e6); color:#333; }

        @media (max-width:880px){
          .card{ flex-direction:column; }
          .right{ width:100%; }
        }
      `}</style>
    </div>
  );
}