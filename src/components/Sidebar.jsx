import { useEffect, useRef, useState } from 'react';
import { animate, motion, useAnimationControls, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { deeds, money } from '../data';
import { celebrate, useEntrance } from '../animation';
import { Icon } from './Icon';

function AnimatedMoney({ value }) {
  const reduced = useReducedMotion();
  const count = useMotionValue(value);
  const formatted = useTransform(count, n => money(Number.isInteger(value) ? Math.round(n) : Math.round(n * 100) / 100));
  useEffect(() => {
    if (reduced) { count.set(value); return; }
    const animation = animate(count, value, { duration: .35, ease: 'easeOut' });
    return () => animation.stop();
  }, [value, count, reduced]);
  return <motion.strong>{formatted}</motion.strong>;
}

export function BudgetTracker({ budget, total, onChange }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const percent = total / budget * 100;
  const over = percent > 100;
  const previousOver = useRef(over);
  const shake = useAnimationControls();
  const reduced = useReducedMotion();
  const entrance = useEntrance(.08);
  useEffect(() => {
    if (over && !previousOver.current && !reduced) {
      void shake.start({ x: [0, -5, 5, -3, 3, 0], transition: { duration: .35 } });
    }
    previousOver.current = over;
  }, [over, reduced, shake]);
  function save(e) {
    e.preventDefault();
    const n = Number(draft);
    if (!/^\d+(\.\d{1,2})?$/.test(draft) || n <= 0 || n > 10000000) return setError('Enter a valid budget above zero.');
    onChange(n); setEditing(false); setError('');
  }
  return <motion.div animate={shake}>
    <motion.section className="side-card budget-card" {...entrance}>
      <div className="side-heading"><span className="section-icon"><Icon name="wallet"/></span><h2>Gift budget</h2></div>
      <div className="budget-amount"><AnimatedMoney value={total}/><span> of {money(budget)}</span></div>
      <div className={'progress ' + (over ? 'over' : '')} role="progressbar" aria-label="Budget used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round(percent))} aria-valuetext={`${Math.round(percent)} percent of budget`}>
        <motion.span initial={false} animate={{ scaleX: Math.min(1, percent / 100) }} transition={{ duration: reduced ? 0 : .35, ease: 'easeOut' }}/>
      </div>
      <div className="budget-foot"><span className={over ? 'error' : ''}>{over ? `${money(total - budget)} over budget` : `${money(budget - total)} left`}</span><button className="text-button" onClick={() => {setDraft(String(budget)); setEditing(!editing); setError('');}}>{editing ? 'Cancel' : 'Edit budget'}</button></div>
      {editing && <form className="budget-edit" onSubmit={save} noValidate><label>Budget (₹)<input autoFocus type="number" step=".01" min=".01" value={draft} onChange={e => setDraft(e.target.value)}/></label>{error && <p className="error" role="alert">{error}</p>}<button className="secondary" type="submit">Save budget</button></form>}
    </motion.section>
  </motion.div>;
}

function SantaFace({ score }) {
  const happy = (score - 50) / 50;
  const reduced = useReducedMotion();
  return <svg className="santa-face" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M9 23c-3 12 2 21 15 22 13-1 18-10 15-22" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1.5"/>
    <path d="M12 20c0-9 24-9 24 0v7c-1 7-7 11-12 11s-11-4-12-11z" fill="#fff" stroke="#6b7280" strokeWidth="1.5"/>
    <path d="M8 17C9 7 17 3 27 4c7 1 10 6 12 13z" fill="#c62828"/>
    <path d="M8 17h32v5H8z" fill="#fff" stroke="#9ca3af" strokeWidth="1.5"/>
    <circle cx="18" cy="25" r="1.4" fill="#111827"/><circle cx="30" cy="25" r="1.4" fill="#111827"/>
    <motion.path d="M18 31 Q24 26 30 31" animate={{ d: `M18 31 Q24 ${26 + happy * 12} 30 31` }} transition={{ duration: reduced ? 0 : .3 }} fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}

function DeedCheckbox({ deed, checked, onChange }) {
  const reduced = useReducedMotion();
  return <label className="deed-option">
    <input type="checkbox" checked={checked} onChange={onChange}/>
    <span className="check-visual" aria-hidden="true">
      <motion.svg viewBox="0 0 20 20" initial={false} animate={{ scale: checked ? 1 : .6, opacity: checked ? 1 : 0 }} transition={{ duration: reduced ? 0 : .18 }}>
        <motion.path d="m4 10 4 4 8-9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: checked ? 1 : 0 }} transition={{ duration: reduced ? 0 : .2 }}/>
      </motion.svg>
    </span>
    <span>{deed.label}</span>
  </label>;
}

export function NiceMeter({ checked, onChange }) {
  const score = 50 + checked.length * 12.5;
  const previousScore = useRef(score);
  const reduced = useReducedMotion();
  const entrance = useEntrance(.16);
  useEffect(() => {
    if (score === 100 && previousScore.current < 100) celebrate();
    previousScore.current = score;
  }, [score]);
  return <motion.section className="side-card meter-card" {...entrance}>
    <div className="side-heading"><span className="section-icon"><Icon name="heart"/></span><h2>Nice meter</h2></div>
    <div className="meter-intro"><p className="side-description">A little kindness goes a long way.</p><SantaFace score={score}/></div>
    <div className="meter-track" role="meter" aria-label="Nice score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}>
      <motion.span className="meter-fill" initial={false} animate={{ scaleX: score / 100 }} transition={{ duration: reduced ? 0 : .3 }}/>
      <motion.span className="meter-marker" initial={false} animate={{ left: `${score}%` }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 22 }}/>
    </div>
    <div className="meter-labels"><span>Naughty</span><strong>{Math.round(score)} / 100</strong><span>Nice</span></div>
    <fieldset className="deeds"><legend>Today’s good deeds</legend>{deeds.map(deed => <DeedCheckbox key={deed.id} deed={deed} checked={checked.includes(deed.id)} onChange={() => onChange(checked.includes(deed.id) ? checked.filter(id => id !== deed.id) : [...checked, deed.id])}/>)}</fieldset>
  </motion.section>;
}
