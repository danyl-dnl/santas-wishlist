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
export function GiftCard({ gift, onStar, onEdit, onDelete, removing }) {
  return <article className={'gift-card' + (removing ? ' removing' : '')}>
    <div className="gift-card-icon"><Icon name="gift" size={20}/></div>
    <div className="gift-info"><h3>{gift.name}</h3><div className="gift-meta"><span>{gift.category}</span>{gift.starred && <span className="wanted"><Icon name="star" size={13}/> Most Wanted</span>}</div></div>
    <span className="priority">{gift.priority}</span>
    <strong className="gift-price">{money(gift.price)}</strong>
    <div className="card-actions">
      <button disabled={removing} className={'icon-button ' + (gift.starred ? 'starred' : '')} aria-label={`${gift.starred ? 'Unstar' : 'Star'} ${gift.name}`} aria-pressed={gift.starred} onClick={() => onStar(gift.id)}><Icon name="star" size={18}/></button>
      <button disabled={removing} className="icon-button" aria-label={`Edit ${gift.name}`} onClick={() => onEdit(gift)}><Icon name="edit" size={18}/></button>
      <button disabled={removing} className="icon-button delete" aria-label={`Delete ${gift.name}`} onClick={() => onDelete(gift.id)}><Icon name="trash" size={18}/></button>
    </div>
  </article>;
}
export function GiftList({ gifts, removing = [], ...actions }) {
  return <div className="gift-list">
    <div className="list-columns" aria-hidden="true"><span>Gift</span><span>Priority</span><span>Price</span><span>Actions</span></div>
    {gifts.map(g => <GiftCard key={g.id} gift={g} removing={removing.includes(g.id)} {...actions}/>)}
  </div>;
}
