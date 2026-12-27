import { useRef, useState } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { categories, priorities, money } from '../data';
import { Modal } from './Modal';
import { Icon } from './Icon';

export function GiftForm({ gift, onSave, onClose }) {
  const [name, setName] = useState(gift?.name ?? '');
  const [price, setPrice] = useState(gift?.price ?? '');
  const [category, setCategory] = useState(gift?.category ?? 'Toys');
  const [priority, setPriority] = useState(gift?.priority ?? 'Medium');
  const [error, setError] = useState(null);
  const nameShake = useAnimationControls();
  const priceShake = useAnimationControls();
  const nameRef = useRef(null);
  const priceRef = useRef(null);
  const reduced = useReducedMotion();
  function invalid(field, message) {
    setError({ field, message });
    const controls = field === 'name' ? nameShake : priceShake;
    if (!reduced) void controls.start({ x: [0, -6, 6, -4, 4, 0], transition: { duration: .3 } });
    (field === 'name' ? nameRef : priceRef).current?.focus();
  }
  function submit(e) {
    e.preventDefault();
    const amount = Number(price);
    if (!name.trim() || name.trim().length > 80) return invalid('name', 'Enter a gift name of 1–80 characters.');
    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000 || !/^\d+(\.\d{1,2})?$/.test(String(price))) return invalid('price', 'Enter a price above zero, up to ₹1,00,00,000, with up to two decimal places.');
    onSave({ name: name.trim(), price: amount, category, priority });
  }
  const clearError = () => setError(null);
  const amount = Number(price);
  return <Modal title={gift ? 'Edit gift' : 'Add a gift'} onClose={onClose} panel>
    <form onSubmit={submit} noValidate className="gift-form">
      <motion.label animate={nameShake}>Gift name<input ref={nameRef} autoFocus value={name} maxLength={80} aria-invalid={error?.field === 'name'} aria-describedby={error?.field === 'name' ? 'gift-error' : undefined} onChange={e => {setName(e.target.value); clearError();}} placeholder="e.g. A telescope"/></motion.label>
      <motion.label animate={priceShake}>Price (₹)<input ref={priceRef} type="number" min="0.01" max="10000000" step="0.01" value={price} aria-invalid={error?.field === 'price'} aria-describedby={error?.field === 'price' ? 'gift-error' : undefined} onChange={e => {setPrice(e.target.value); clearError();}} placeholder="e.g. 1499"/></motion.label>
      <div className="form-row">
        <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Priority<select value={priority} onChange={e => setPriority(e.target.value)}>{priorities.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      {error && <p id="gift-error" role="alert" className="error">{error.message}</p>}
      <section className="gift-preview" aria-label="Gift preview">
        <p className="preview-label">Live preview</p>
        <div className="preview-row"><span className="gift-card-icon"><Icon name="gift"/></span><div><strong>{name.trim() || 'Gift name'}</strong><p>{category} · {priority}</p></div><strong>{Number.isFinite(amount) && amount > 0 ? money(amount) : '₹0'}</strong></div>
      </section>
      <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary" type="submit">{gift ? 'Save changes' : 'Add gift'}</button></div>
    </form>
  </Modal>;
}
