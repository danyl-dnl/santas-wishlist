import { useState } from 'react';
import { categories, priorities } from '../data';
import { Modal } from './Modal';
export function GiftForm({ gift, onSave, onClose }) {
  const [name, setName] = useState(gift?.name ?? '');
  const [price, setPrice] = useState(gift?.price ?? '');
  const [category, setCategory] = useState(gift?.category ?? 'Toys');
  const [priority, setPriority] = useState(gift?.priority ?? 'Medium');
  const [error, setError] = useState('');
  function submit(e) {
    e.preventDefault();
    const amount = Number(price);
    if (!name.trim() || name.trim().length > 80) return setError('Enter a gift name of 1–80 characters.');
    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000 || !/^\d+(\.\d{1,2})?$/.test(String(price))) return setError('Enter a price above zero, with up to two decimal places.');
    onSave({ name: name.trim(), price: amount, category, priority });
  }
  return <Modal title={gift ? 'Edit gift' : 'Add a gift'} onClose={onClose}>
    <form onSubmit={submit} noValidate className="gift-form">
      <label>Gift name<input autoFocus value={name} maxLength={80} onChange={e => setName(e.target.value)} placeholder="e.g. A telescope"/></label>
      <label>Price (₹)<input type="number" min="0.01" max="10000000" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 1499"/></label>
      <div className="form-row">
        <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Priority<select value={priority} onChange={e => setPriority(e.target.value)}>{priorities.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary" type="submit">{gift ? 'Save changes' : 'Add gift'}</button></div>
    </form>
  </Modal>;
}
