import {
  Gift, Search, Plus, Mail, Volume2, VolumeX, Pencil, Trash2, Wallet,
  Heart, CalendarDays, X, Check, Star, Send, ListFilter, ArrowUpDown, Download
} from 'lucide-react';

const icons = {
  gift: Gift, search: Search, plus: Plus, mail: Mail, volume: Volume2,
  mute: VolumeX, edit: Pencil, trash: Trash2, wallet: Wallet, heart: Heart,
  calendar: CalendarDays, close: X, check: Check, star: Star, send: Send,
  filter: ListFilter, sort: ArrowUpDown, download: Download
};
export function Icon({ name, size = 20, className = '' }) {
  const Component = icons[name];
  return <Component className={className} size={size} strokeWidth={1.8} aria-hidden="true"/>;
}
