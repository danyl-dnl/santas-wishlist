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
    <div className="gift-card-icon"><Icon name="gift" size={23}/></div>
    <div className="gift-info"><h3>{gift.name}</h3><div className="gift-meta"><span>{gift.category}</span><span className={'priority priority-' + gift.priority.toLowerCase()}>{gift.priority}</span>{gift.starred && <span className="wanted">Most Wanted</span>}</div></div>
    <strong className="gift-price">{money(gift.price)}</strong>
    <div className="card-actions">
      <button disabled={removing} className={'icon-button ' + (gift.starred ? 'starred' : '')} aria-label={`${gift.starred ? 'Unstar' : 'Star'} ${gift.name}`} aria-pressed={gift.starred} onClick={() => onStar(gift.id)}><Icon name="star" size={18}/></button>
      <button disabled={removing} className="icon-button" aria-label={`Edit ${gift.name}`} onClick={() => onEdit(gift)}><Icon name="edit" size={18}/></button>
      <button disabled={removing} className="icon-button delete" aria-label={`Delete ${gift.name}`} onClick={() => onDelete(gift.id)}><Icon name="trash" size={18}/></button>
    </div>
  </article>;
}
export function EmptyArt() {
  return <svg className="empty-art" viewBox="0 0 160 112" aria-hidden="true">
    <ellipse cx="80" cy="99" rx="56" ry="8" fill="#ddd2bb"/>
    <path d="M39 51 80 63 121 51v38L80 103 39 89Z" fill="#315b4b"/>
    <path d="M80 63 121 51v38L80 103Z" fill="#234438"/>
    <path d="M72 61 85 62v39l-5 2-8-3Z" fill="#d5ab62"/>
    <path d="m34 43 45 12 47-12v12L80 68 34 55Z" fill="#426e59"/>
    <path d="m34 43 45-13 47 13-46 14Z" fill="#65836b"/>
    <path d="m71 33 13-3 14 4-16 5v18l-12-3V37Z" fill="#dfb76c"/>
    <path d="M80 32C48 32 47 12 58 13c12 0 18 13 22 19Zm0 0c29 0 34-20 22-20-12 0-19 14-22 20Z" fill="none" stroke="#b58c49" strokeWidth="5" strokeLinecap="round"/>
    <path d="m24 23 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm111 40 1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" fill="#c49c55"/>
  </svg>;
}
export function GiftList({ gifts, removing = [], ...actions }) {
  return <div className="gift-list">{gifts.map(g => <GiftCard key={g.id} gift={g} removing={removing.includes(g.id)} {...actions}/>)}</div>;
}
