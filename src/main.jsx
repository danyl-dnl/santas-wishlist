import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useLocalStorage } from './hooks/useLocalStorage';
import { categories, deeds, daysUntilChristmas, money, sampleGifts, selectGifts, validGift } from './data';
import { Icon } from './components/Icon';
import { Lights, NorthPoleScene } from './components/NorthPoleScene';
import { GiftForm } from './components/GiftForm';
import { EmptyArt, Filters, GiftList } from './components/GiftList';
import { BudgetTracker, NiceMeter } from './components/Sidebar';
import { SendToSanta } from './components/SendToSanta';
import './styles.css';

const dayKey = date => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
const defaultFilters = { search: '', category: '', priority: '', sort: 'date' };
let audioContext;
function chime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext ??= new AudioContextClass();
    if (audioContext.state === 'suspended') void audioContext.resume().catch(() => {});
    const now = audioContext.currentTime;
    [880, 1320].forEach((frequency, i) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(i ? .025 : .045, now + .02);
      gain.gain.exponentialRampToValueAtTime(.0001, now + .65);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(now); oscillator.stop(now + .67);
    });
  } catch { /* Audio is optional. */ }
}
function App() {
  const [gifts, setGifts] = useLocalStorage('northpole.gifts.v1', [], v => Array.isArray(v) && v.every(validGift));
  const [budget, setBudget] = useLocalStorage('northpole.budget.v1', 5000, v => Number.isFinite(v) && v > 0 && v <= 10000000);
  const [daily, setDaily] = useLocalStorage('northpole.deeds.v1', { day: dayKey(new Date()), checked: [] }, v => v && typeof v.day === 'string' && Array.isArray(v.checked) && v.checked.every(id => deeds.some(d => d.id === id)) && new Set(v.checked).size === v.checked.length);
  const [sound, setSound] = useLocalStorage('northpole.sound.v1', false, v => typeof v === 'boolean');
  const [today, setToday] = useState(() => new Date());
  const [filters, setFilters] = useState(defaultFilters);
  const [form, setForm] = useState(null);
  const [undo, setUndo] = useState(null);
  const [removing, setRemoving] = useState([]);
  const deletionTimers = useRef(new Map());
  useEffect(() => {
    const timers = deletionTimers.current;
    return () => { timers.forEach(clearTimeout); timers.clear(); };
  }, []);
  useEffect(() => {
    const timer = setInterval(() => setToday(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 10000);
    return () => clearTimeout(timer);
  }, [undo]);
  const checked = daily.day === dayKey(today) ? daily.checked : [];
  const total = gifts.reduce((sum, g) => sum + g.price, 0);
  const visible = useMemo(() => selectGifts(gifts, filters), [gifts, filters]);
  const ordered = useMemo(() => selectGifts(gifts, defaultFilters), [gifts]);
  const play = () => { if (sound) chime(); };
  function saveGift(fields) {
    if (form?.id) setGifts(old => old.map(g => g.id === form.id ? { ...g, ...fields } : g));
    else setGifts(old => [{ ...fields, id: crypto.randomUUID(), starred: false, createdAt: Date.now() }, ...old]);
    setForm(null); play();
    if (!form?.id) setFilters(defaultFilters);
  }
  function removeGift(id) {
    const index = gifts.findIndex(g => g.id === id);
    if (index < 0 || deletionTimers.current.has(id)) return;
    const gift = gifts[index];
    setRemoving(old => [...old, id]);
    const timer = setTimeout(() => {
      setUndo({ gift, index });
      setGifts(old => old.filter(g => g.id !== id));
      setRemoving(old => old.filter(item => item !== id));
      deletionTimers.current.delete(id);
      play();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
    deletionTimers.current.set(id, timer);
  }
  function restore() {
    if (!undo) return;
    setGifts(old => {
      if (old.some(g => g.id === undo.gift.id)) return old;
      const next = [...old]; next.splice(Math.min(undo.index, next.length), 0, undo.gift); return next;
    });
    setUndo(null); play();
  }
  const days = daysUntilChristmas(today);
  return <div className="app">
    <div className="snowfall" aria-hidden="true">{Array.from({length: 34}, (_, i) => <i key={i} style={{'--x': `${(i * 37 + 7) % 100}%`, '--delay': `${-(i * 1.7)}s`, '--duration': `${12 + i % 9}s`, '--size': `${2 + i % 3}px`}}/>)}</div>
    <Lights/>
    <header className="site-header wrap">
      <div className="brand"><span className="brand-mark"><Icon name="star" size={25}/></span><div><strong>North Pole</strong><span>POST OFFICE</span></div></div>
      <button className="sound-toggle" aria-pressed={sound} onClick={() => {if (!sound) chime(); setSound(!sound);}}><Icon name={sound ? 'volume' : 'mute'} size={18}/><span>Sound {sound ? 'on' : 'off'}</span></button>
    </header>
    <main className="wrap">
      <section className="hero">
        <NorthPoleScene/>
        <div className="hero-content"><div className="eyebrow"><Icon name="sparkle" size={16}/> NORTH POLE POST OFFICE</div>
          <h1>Santa’s Wishlist</h1><p>A cozy place to keep your Christmas wishes.</p>
        </div>
        <div className="countdown"><Icon name="calendar" size={19}/><span><strong>{days === 0 ? 'Christmas is here!' : `${days} days`}</strong>{days !== 0 && ' to Christmas'}</span></div>
      </section>
      <div className="workspace">
        <section className="wishlist">
          <div className="list-heading"><div><div className="overline">THE WISHBOOK</div><h2>Your wishlist <span className="count">{gifts.length}</span></h2></div>
            <button className="primary add-button" onClick={() => setForm({})}><Icon name="plus" size={19}/> Add gift</button>
          </div>
          <Filters filters={filters} onChange={setFilters}/>
          {visible.length ? <GiftList gifts={visible} removing={removing} onStar={id => {setGifts(old => old.map(g => g.id === id ? {...g, starred: !g.starred} : g)); play();}} onEdit={setForm} onDelete={removeGift}/> :
            <div className="empty-state">
              <EmptyArt/>
              <h3>{gifts.length ? 'No matching gifts' : 'Your wishlist is empty'}</h3>
              <p>{gifts.length ? 'Try another search or clear your filters.' : 'Every great Christmas wish starts somewhere. Add a gift to begin your list.'}</p>
              {gifts.length ? <button className="secondary" onClick={() => setFilters(defaultFilters)}>Clear filters</button> :
                <button className="secondary" onClick={() => {setGifts(sampleGifts()); setFilters(defaultFilters); play();}}>Load sample gifts</button>}
            </div>}
          <div className="list-summary"><span>{gifts.length} {gifts.length === 1 ? 'gift' : 'gifts'} on your list</span><strong>Total {money(total)}</strong></div>
        </section>
        <aside className="sidebar">
          <BudgetTracker budget={budget} total={total} onChange={setBudget}/>
          <NiceMeter checked={checked} onChange={v => setDaily({day: dayKey(today), checked: v})}/>
          <SendToSanta gifts={ordered} score={50 + checked.length * 12.5}/>
        </aside>
      </div>
    </main>
    <footer className="wrap footer"><Icon name="star" size={15}/> Made with a little North Pole magic</footer>
    {form && <GiftForm key={form.id ?? 'new'} gift={form.id ? form : null} onSave={saveGift} onClose={() => setForm(null)}/>}
    {undo && <div className="toast" role="status"><span>“{undo.gift.name}” deleted.</span><button onClick={restore}>Undo</button><button className="icon-button" aria-label="Dismiss notification" onClick={() => setUndo(null)}><Icon name="close" size={17}/></button></div>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
