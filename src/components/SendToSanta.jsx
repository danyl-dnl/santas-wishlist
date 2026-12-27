import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Modal } from './Modal';
import { Icon } from './Icon';
import { celebrate, useEntrance } from '../animation';
import { downloadLetter } from '../letterImage';

function Flight() {
  return <div className="flight" role="status">
    <div className="flight-scene" aria-hidden="true">
      <motion.div className="flight-paper" initial={{ scaleY: 1, opacity: 1 }} animate={{ scaleY: [1, .3, .3], opacity: [1, 1, 0] }} transition={{ duration: .85, times: [0, .65, 1] }}>
        <span/><span/><span/>
      </motion.div>
      <motion.div className="mail-carrier" initial={{ x: 0 }} animate={{ x: [0, 0, 300] }} transition={{ duration: 2.6, times: [0, .58, 1], ease: 'easeInOut' }}>
        <motion.svg className="flight-envelope" viewBox="0 0 100 66" initial={{ opacity: 0, x: -36 }} animate={{ opacity: [0, 0, 1, 1], x: [-36, -36, 0, 0] }} transition={{ duration: 1.45, times: [0, .35, .8, 1] }}>
          <rect x="2" y="2" width="96" height="62" rx="5" fill="white" stroke="#9ca3af" strokeWidth="2"/>
          <path d="m3 6 47 32L97 6M3 61l34-26m60 26L63 35" fill="none" stroke="#9ca3af" strokeWidth="2"/>
          <motion.g style={{ transformOrigin: '50px 34px' }} initial={{ scale: 0 }} animate={{ scale: [0, 1.25, 1] }} transition={{ delay: .95, duration: .35 }}>
            <circle cx="50" cy="34" r="10" fill="#c62828"/><path d="m45 34 3 3 6-7" fill="none" stroke="white" strokeWidth="1.8"/>
          </motion.g>
        </motion.svg>
        <motion.svg className="flight-sleigh" viewBox="0 0 130 55" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .25 }}>
          <path d="M14 12c6 18 14 24 30 24h37c17 0 26-8 30-24 3-9 12-10 17-5-10-3-12 1-15 11-4 15-14 24-30 24H41C25 42 17 30 14 12Z" fill="#c62828"/>
          <path d="m40 40-4 8m43-8 5 8M12 48h81c13 0 23-6 26-14" fill="none" stroke="#6b7280" strokeWidth="3" strokeLinecap="round"/>
        </motion.svg>
      </motion.div>
    </div>
    <p>Santa’s sleigh is carrying your letter to the North Pole.</p>
  </div>;
}

export function SendToSanta({ gifts, score }) {
  const [stage, setStage] = useState('closed');
  const [name, setName] = useState('');
  const [letter, setLetter] = useState('');
  const [snapshot, setSnapshot] = useState(null);
  const [downloadStatus, setDownloadStatus] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [characters, setCharacters] = useState(0);
  const [error, setError] = useState('');
  const skipRef = useRef(null);
  const doneRef = useRef(null);
  const reduced = useReducedMotion();
  const entrance = useEntrance(.24);

  useEffect(() => {
    if (stage === 'flying') {
      skipRef.current?.focus();
      const timer = setTimeout(() => setStage('typing'), 2600);
      return () => clearTimeout(timer);
    }
    if (stage === 'typing') {
      const start = performance.now();
      const timer = setInterval(() => {
        const progress = Math.min(1, (performance.now() - start) / 2400);
        setCharacters(Math.ceil(letter.length * progress));
        if (progress === 1) { clearInterval(timer); setStage('letter'); }
      }, 24);
      return () => clearInterval(timer);
    }
    if (stage === 'letter') {
      doneRef.current?.focus();
      celebrate();
    }
  }, [stage, letter]);

  function send(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter the child’s name.');
    if (!gifts.length) return;
    const reply = `Dear ${name.trim()},\n\nYour wishlist has arrived safely at the North Pole. I’ve noted your top wish, ${gifts[0].name}, and your nice meter score of ${Math.round(score)}/100.\n\nKeep spreading kindness!\n\nWith warm wishes,\nSanta Claus`;
    setLetter(reply);
    setSnapshot({ name: name.trim(), gifts: gifts.map(gift => ({ ...gift })), score, letter: reply });
    setDownloadStatus('');
    setCharacters(0); setError(''); setStage(reduced ? 'letter' : 'flying');
  }
  function skip() { setCharacters(letter.length); setStage('letter'); }
  async function saveLetter() {
    if (!snapshot || downloading) return;
    setDownloading(true); setDownloadStatus('');
    try {
      await downloadLetter(snapshot);
      setDownloadStatus('PNG download started.');
    } catch {
      setDownloadStatus('Could not download the letter. Please try again.');
    } finally {
      setDownloading(false);
    }
  }
  return <>
    <motion.section className="send-card" {...entrance}>
      <div className="side-heading"><Icon name="mail"/><h2>Ready for Santa?</h2></div>
      <p>Seal your wishes and send them to the North Pole.</p>
      <button className="send-button" disabled={!gifts.length} onClick={() => {setName(''); setError(''); setStage('name');}}><Icon name="mail" size={18}/> Send to Santa</button>
      {!gifts.length && <small>Add a gift to send your list.</small>}
    </motion.section>
    {stage !== 'closed' && <Modal title={stage === 'name' ? 'Send to Santa' : stage === 'flying' ? 'On its way!' : 'A letter from Santa'} onClose={() => setStage('closed')}>
      {stage === 'name' ? <form className="gift-form" onSubmit={send}><p>Whose wishlist is Santa receiving?</p>
        <label>Child’s name<input autoFocus value={name} maxLength={60} onChange={e => {setName(e.target.value); setError('');}} placeholder="Enter a name"/></label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="modal-actions"><button type="button" className="secondary" onClick={() => setStage('closed')}>Cancel</button><button className="primary" type="submit">Seal envelope</button></div>
      </form> : <>
        {stage === 'flying' ? <Flight/> : <div className="letter">
          <div className="letter-seal"><Icon name="star" size={24}/></div>
          <div className="letter-text">
            <p className="letter-measure" aria-hidden="true">{letter}</p>
            <p className="typed-letter" aria-hidden="true">{stage === 'typing' ? letter.slice(0, characters) : letter}{stage === 'typing' && <span className="typing-cursor">▏</span>}</p>
            <p className="sr-only">{letter}</p>
          </div>
        </div>}
        {stage === 'letter' && downloadStatus && <p className="download-status" role="status">{downloadStatus}</p>}
        <div className="modal-actions">{stage === 'letter'
          ? <><button className="secondary" onClick={saveLetter} disabled={downloading}><Icon name="download" size={17}/>{downloading ? 'Preparing PNG…' : 'Download letter'}</button>
            <button ref={doneRef} className="primary" onClick={() => setStage('closed')}>Lovely, thank you</button></>
          : <button ref={skipRef} className="secondary" onClick={skip}>Skip</button>}</div>
      </>}
    </Modal>}
  </>;
}
