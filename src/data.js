export const categories = ['Toys', 'Books', 'Tech', 'Clothes', 'Games', 'Other'];
export const priorities = ['Low', 'Medium', 'High'];
export const deeds = [
  { id: 'help', label: 'Helped someone at home' },
  { id: 'kind', label: 'Spoke kindly to someone' },
  { id: 'tidy', label: 'Tidied up my things' },
  { id: 'share', label: 'Shared with a friend' },
];
export const money = value => '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value);
export const priorityRank = { Low: 1, Medium: 2, High: 3 };
export function daysUntilChristmas(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let christmas = new Date(today.getFullYear(), 11, 25);
  if (today > christmas) christmas = new Date(today.getFullYear() + 1, 11, 25);
  return Math.round((Date.UTC(christmas.getFullYear(), 11, 25) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
}
export function selectGifts(gifts, { search, category, priority, sort }) {
  const query = search.trim().toLowerCase();
  return gifts.filter(g => g.name.toLowerCase().includes(query) && (!category || g.category === category) && (!priority || g.priority === priority))
    .sort((a, b) => Number(b.starred) - Number(a.starred) || (
      sort === 'price' ? b.price - a.price :
      sort === 'priority' ? priorityRank[b.priority] - priorityRank[a.priority] :
      sort === 'name' ? a.name.localeCompare(b.name) :
      b.createdAt - a.createdAt
    ));
}
export function validGift(g) {
  return Boolean(g && typeof g.id === 'string' && g.id.length > 0 && typeof g.name === 'string' &&
    g.name.trim().length > 0 && g.name.trim().length <= 80 &&
    Number.isFinite(g.price) && g.price > 0 && g.price <= 10000000 && categories.includes(g.category) &&
    priorities.includes(g.priority) && typeof g.starred === 'boolean' && Number.isFinite(g.createdAt));
}
export const sampleGifts = () => [
  ['Watercolor set', 1299, 'Other', 'High', true],
  ['The midnight storybook', 499, 'Books', 'Medium', false],
  ['Wooden puzzle', 799, 'Games', 'Low', false],
].map(([name, price, category, priority, starred], i) => ({
  id: crypto.randomUUID(), name, price, category, priority, starred, createdAt: Date.now() - i * 1000,
}));
