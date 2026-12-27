import { useState } from 'react';
import { deeds, money } from '../data';
import { Icon } from './Icon';
export function BudgetTracker({ budget, total, onChange }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const percent = total / budget * 100;
  function save(e) {
    e.preventDefault();
    const n = Number(draft);
    if (!/^\d+(\.\d{1,2})?$/.test(draft) || n <= 0 || n > 10000000) return setError('Enter a valid budget above zero.');
    onChange(n); setEditing(false); setError('');
  }
  return <section className="side-card budget-card">
    <div className="side-heading"><span className="section-icon"><Icon name="wallet"/></span><h2>Gift budget</h2></div>
    <div className="budget-amount"><strong>{money(total)}</strong><span> of {money(budget)}</span></div>
    <div className={'progress ' + (percent > 100 ? 'over' : '')} role="progressbar" aria-label="Budget used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round(percent))} aria-valuetext={`${Math.round(percent)} percent of budget`}><span style={{width: `${Math.min(100, percent)}%`}}/></div>
    <div className="budget-foot"><span className={percent > 100 ? 'error' : ''}>{percent > 100 ? `${money(total - budget)} over budget` : `${money(budget - total)} left`}</span><button className="text-button" onClick={() => {setDraft(String(budget)); setEditing(!editing); setError('');}}>{editing ? 'Cancel' : 'Edit budget'}</button></div>
    {editing && <form className="budget-edit" onSubmit={save} noValidate><label>Budget (₹)<input autoFocus type="number" step=".01" min=".01" value={draft} onChange={e => setDraft(e.target.value)}/></label>{error && <p className="error" role="alert">{error}</p>}<button className="secondary" type="submit">Save budget</button></form>}
  </section>;
}
export function NiceMeter({ checked, onChange }) {
  const score = 50 + checked.length * 12.5;
  return <section className="side-card meter-card">
    <div className="side-heading"><span className="section-icon"><Icon name="heart"/></span><h2>Nice meter</h2></div>
    <p className="side-description">A little kindness goes a long way.</p>
    <div className="meter-track" role="meter" aria-label="Nice score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}><span className="meter-marker" style={{left: `${score}%`}}/></div>
    <div className="meter-labels"><span>Naughty</span><strong>{Math.round(score)} / 100</strong><span>Nice</span></div>
    <fieldset className="deeds"><legend>Today’s good deeds</legend>{deeds.map(deed => <label key={deed.id}><input type="checkbox" checked={checked.includes(deed.id)} onChange={() => onChange(checked.includes(deed.id) ? checked.filter(id => id !== deed.id) : [...checked, deed.id])}/><span>{deed.label}</span></label>)}</fieldset>
  </section>;
}
