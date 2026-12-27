import { useEffect, useState } from 'react';
import { Modal } from './Modal';
import { Icon } from './Icon';
function Sleigh() {
  return <svg className="sleigh" viewBox="0 0 130 72" aria-hidden="true">
    <path d="M25 30h53c8 0 13-4 16-13 4-11 17-10 22-3-12-5-16 1-20 13-5 16-13 24-27 24H39C27 51 19 43 17 31c3 5 6 6 8 6Z" fill="#913e4c" stroke="#e3b76e" strokeWidth="2"/>
    <path d="M40 51l-4 10m34-10 5 10M17 61h72c13 0 20-5 23-14" fill="none" stroke="#b88c4e" strokeWidth="3" strokeLinecap="round"/>
    <path d="M37 29c-5-8-2-17 8-20l-3-6 11 1-2 7c10 3 14 11 10 18Z" fill="#416b51" stroke="#d4ad68" strokeWidth="2"/>
    <path d="m44 11 10 1" stroke="#d4ad68" strokeWidth="3"/>
  </svg>;
}
export function SendToSanta({ gifts, score }) {
  const [stage, setStage] = useState('closed');
  const [name, setName] = useState('');
  const [letter, setLetter] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (stage !== 'flying') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setStage('letter'), reduced ? 100 : 2600);
    return () => clearTimeout(timer);
  }, [stage]);
  function send(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter the child’s name.');
    if (!gifts.length) return;
    setLetter({ name: name.trim(), wish: gifts[0].name, score: Math.round(score) });
    setError(''); setStage('flying');
  }
  return <>
    <section className="send-card">
      <div className="send-decoration" aria-hidden="true"><Icon name="sparkle" size={44}/></div>
      <div className="send-kicker"><Icon name="mail" size={17}/> NORTH POLE POST</div>
      <h2>Ready for Santa?</h2>
      <p>Seal your wishes and send them to the North Pole.</p>
      <button className="send-button" disabled={!gifts.length} onClick={() => {setName(''); setError(''); setStage('name');}}><Icon name="mail" size={18}/> Send to Santa</button>
      {!gifts.length && <small>Add a gift to send your list.</small>}
    </section>
    {stage === 'name' && <Modal title="Send to Santa" onClose={() => setStage('closed')}>
      <form className="gift-form" onSubmit={send}><p>Whose wishlist is Santa receiving?</p><label>Child’s name<input autoFocus value={name} maxLength={60} onChange={e => setName(e.target.value)} placeholder="Enter a name"/></label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="modal-actions"><button type="button" className="secondary" onClick={() => setStage('closed')}>Cancel</button><button className="primary" type="submit">Seal envelope</button></div>
      </form>
    </Modal>}
    {stage === 'flying' && <Modal title="On its way!" onClose={() => setStage('closed')}>
      <div className="flight" role="status"><div className="flight-sky"><div className="folding-paper"/><div className="flying-envelope"><Icon name="mail" size={42}/></div><Sleigh/></div><p>Your wishlist is flying by sleigh to the North Pole.</p></div>
    </Modal>}
    {stage === 'letter' && letter && <Modal title="A letter from Santa" onClose={() => setStage('closed')}>
      <div className="letter"><div className="letter-seal"><Icon name="star" size={25}/></div><p>Dear {letter.name},</p><p>Your wishlist has arrived safely at the North Pole. I’ve noted your top wish, <strong>{letter.wish}</strong>, and your nice meter score of <strong>{letter.score}/100</strong>.</p><p>Keep spreading kindness!</p><p className="signature">With warm wishes,<br/>Santa Claus</p></div>
      <div className="modal-actions"><button className="primary" onClick={() => setStage('closed')}>Lovely, thank you</button></div>
    </Modal>}
  </>;
}
