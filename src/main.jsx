import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { useEntrance } from './animation';
import { useLocalStorage } from './hooks/useLocalStorage';
import { deeds, daysUntilChristmas, money, sampleGifts, selectGifts, validGift } from './data';
import { Icon } from './components/Icon';
import { GiftForm } from './components/GiftForm';
import { Filters, GiftList } from './components/GiftList';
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
  const reduced = useReducedMotion();
  const listEntrance = useEntrance();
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
    if (index < 0) return;
    setUndo({ gift: gifts[index], index });
    setGifts(old => old.filter(g => g.id !== id));
    play();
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
    {!reduced && <div className="snowfall" aria-hidden="true">{Array.from({length: 24}, (_, i) => <motion.i key={i} style={{left: `${(i * 37 + 7) % 100}%`, width: 2 + i % 3, height: 2 + i % 3}}
      initial={{ y: -12 }} animate={{ y: '105vh', x: 32 }} transition={{ duration: 12 + i % 9, delay: -i * 1.7, repeat: Infinity, ease: 'linear' }}/>)}</div>}
    <header className="site-header">
      <div className="wrap header-inner">
        <div className="brand"><span className="brand-mark"><Icon name="gift" size={24}/></span><h1>Santa’s Wishlist</h1></div>
        <div className="header-actions">
          <div className="countdown"><Icon name="calendar" size={18}/><span>{days === 0 ? 'Christmas is here!' : `${days} days to Christmas`}</span></div>
          <button className="sound-toggle" aria-pressed={sound} onClick={() => {if (!sound) chime(); setSound(!sound);}}><Icon name={sound ? 'volume' : 'mute'} size={18}/><span>Sound {sound ? 'on' : 'off'}</span></button>
          <button className="primary add-button" onClick={() => setForm({})}><Icon name="plus" size={19}/> Add gift</button>
        </div>
      </div>
    </header>
    <main className="wrap">
      <div className="workspace">
        <motion.section className="wishlist" {...listEntrance}>
          <div className="list-heading"><div><h2>Your wishlist <span className="count">{gifts.length}</span></h2><p>Manage and organize your Christmas wishes.</p></div></div>
          <Filters filters={filters} onChange={setFilters}/>
          <GiftList gifts={visible} onStar={id => {setGifts(old => old.map(g => g.id === id ? {...g, starred: !g.starred} : g)); play();}} onEdit={setForm} onDelete={removeGift}/>
          {!visible.length &&
            <div className="empty-state">
              <motion.span className="empty-icon" animate={reduced ? {} : { y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}><Icon name="gift" size={24}/></motion.span>
              <h3>{gifts.length ? 'No matching gifts' : 'Your wishlist is empty'}</h3>
              <p>{gifts.length ? 'Try another search or clear your filters.' : 'Add a gift to start your wishlist.'}</p>
              {gifts.length ? <button className="secondary" onClick={() => setFilters(defaultFilters)}>Clear filters</button> :
                <button className="secondary" onClick={() => {setGifts(sampleGifts()); setFilters(defaultFilters); play();}}>Load sample gifts</button>}
            </div>}
          <div className="list-summary"><span>{gifts.length} {gifts.length === 1 ? 'gift' : 'gifts'} on your list</span><strong>Total {money(total)}</strong></div>
        </motion.section>
        <aside className="sidebar">
          <BudgetTracker budget={budget} total={total} onChange={setBudget}/>
          <NiceMeter checked={checked} onChange={v => setDaily({day: dayKey(today), checked: v})}/>
          <SendToSanta gifts={ordered} score={50 + checked.length * 12.5}/>
        </aside>
      </div>
    </main>
    {form && <GiftForm key={form.id ?? 'new'} gift={form.id ? form : null} onSave={saveGift} onClose={() => setForm(null)}/>}
    <AnimatePresence>{undo && <motion.div className="toast" role="status" initial={reduced ? false : {opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} exit={reduced ? {opacity: 0} : {opacity: 0, y: 8}} transition={{duration: reduced ? 0 : .2}}><span>“{undo.gift.name}” deleted.</span><button onClick={restore}>Undo</button><button className="icon-button" aria-label="Dismiss notification" onClick={() => setUndo(null)}><Icon name="close" size={17}/></button></motion.div>}</AnimatePresence>
  </div>;
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>);
