const paths = {
  star: <path d="m12 2 2.9 6.2 6.8.9-5 4.8 1.2 6.8-5.9-3.3-5.9 3.3 1.2-6.8-5-4.8 6.8-.9z"/>,
  sparkle: <><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></>,
  gift: <><rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v8h14v-8M12 9v12M12 9c-8 0-8-6-4-6 3 0 4 6 4 6Zm0 0c8 0 8-6 4-6-3 0-4 6-4 6Z"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  volume: <><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></>,
  mute: <><path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/></>,
  edit: <><path d="m4 16 11-11 4 4L8 20H4zM13 7l4 4"/></>,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="3"/><path d="M21 10h-6a3 3 0 0 0 0 6h6"/><path d="M16 13h.1"/></>,
  heart: <path d="M12 21 4.5 13.5C-1 8 6 2 10 6l2 2 2-2c4-4 11 2 5.5 7.5z"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m4 12 5 5L20 6"/>,
};
export function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
