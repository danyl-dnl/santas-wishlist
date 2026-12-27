import { forwardRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { categories, priorities, money } from '../data';
import { Icon } from './Icon';
export function Filters({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  return <div className="filters">
    <label className="search-field"><Icon name="search" size={18}/><span className="sr-only">Search gifts</span><input placeholder="Search gifts..." value={filters.search} onChange={e => update('search', e.target.value)}/></label>
    <div className="filter-selects">
      <label><span className="sr-only">Filter by category</span><select value={filters.category} onChange={e => update('category', e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
      <label><span className="sr-only">Filter by priority</span><select value={filters.priority} onChange={e => update('priority', e.target.value)}><option value="">All priorities</option>{priorities.map(p => <option key={p}>{p}</option>)}</select></label>
      <label><span className="sr-only">Sort gifts</span><select value={filters.sort} onChange={e => update('sort', e.target.value)}><option value="date">Date added</option><option value="price">Price: high to low</option><option value="priority">Priority: high to low</option><option value="name">Name: A–Z</option></select></label>
    </div>
  </div>;
}
export const GiftCard = forwardRef(function GiftCard({ gift, onStar, onEdit, onDelete }, ref) {
  const reduced = useReducedMotion();
  return <motion.article ref={ref} className="gift-card" layout="position"
    initial={reduced ? false : { opacity: 0, x: -12 }}
    animate={{ opacity: 1, x: 0 }}
    exit={reduced ? { opacity: 0 } : { opacity: 0, x: 16 }}
    transition={{ duration: reduced ? 0 : .25, layout: reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 } }}>
    <div className="gift-card-icon"><Icon name="gift" size={20}/></div>
    <div className="gift-info"><h3>{gift.name}</h3><div className="gift-meta"><span>{gift.category}</span>{gift.starred && <span className="wanted"><Icon name="star" size={13}/> Most Wanted</span>}</div></div>
    <span className="priority">{gift.priority}</span>
    <strong className="gift-price">{money(gift.price)}</strong>
    <div className="card-actions">
      <button className={'icon-button star-button ' + (gift.starred ? 'starred' : '')} aria-label={`${gift.starred ? 'Unstar' : 'Star'} ${gift.name}`} aria-pressed={gift.starred} onClick={() => onStar(gift.id)}>
        <motion.span animate={{ scale: gift.starred && !reduced ? [1, 1.35, 1] : 1 }} transition={{ duration: .3 }}><Icon name="star" size={18}/></motion.span>
        <AnimatePresence>{gift.starred && !reduced && <motion.span key="sparkles" className="star-sparkles" initial={{ opacity: 1 }} animate={{ opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: .4 }}>
          {[[0,-14],[13,-5],[-13,-6]].map(([x,y], i) => <motion.i key={i} initial={{ x: 0, y: 0, scale: 0 }} animate={{ x, y, scale: [0, 1, 0] }} transition={{ duration: .4 }}/>)}
        </motion.span>}</AnimatePresence>
      </button>
      <button className="icon-button" aria-label={`Edit ${gift.name}`} onClick={() => onEdit(gift)}><Icon name="edit" size={18}/></button>
      <button className="icon-button delete" aria-label={`Delete ${gift.name}`} onClick={() => onDelete(gift.id)}><Icon name="trash" size={18}/></button>
    </div>
  </motion.article>;
});
export function GiftList({ gifts, ...actions }) {
  return <div className="gift-list">
    {gifts.length > 0 && <div className="list-columns" aria-hidden="true"><span>Gift</span><span>Priority</span><span>Price</span><span>Actions</span></div>}
    <AnimatePresence initial={false} mode="popLayout">
      {gifts.map(g => <GiftCard key={g.id} gift={g} {...actions}/>)}
    </AnimatePresence>
  </div>;
}
