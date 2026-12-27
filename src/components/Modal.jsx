import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Icon } from './Icon';

export function Modal({ title, onClose, children, panel = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    dialog.showModal();
    dialog.querySelector('input')?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);
  function keepFocusInside(e) {
    if (e.key !== 'Tab') return;
    const items = [...ref.current.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')];
    if (!items.length) { e.preventDefault(); return; }
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  return <motion.dialog ref={ref} className={'modal' + (panel ? ' gift-panel' : '')}
    initial={reduced ? false : panel ? { x: '100%', opacity: 0 } : { y: 8, opacity: 0 }}
    animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: .25, ease: 'easeOut' }}
    onKeyDown={keepFocusInside}
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="modal-title">
    <div className="modal-inner">
      <div className="modal-heading"><h2 id="modal-title">{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close"/></button></div>
      {children}
    </div>
  </motion.dialog>;
}
