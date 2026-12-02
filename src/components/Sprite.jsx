// Symboles SVG partagés : logo + icônes au trait (réutilisés avec <use href="#...">).
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="sym" viewBox="-6 -6 522 584">
          <circle cx="252" cy="287" r="250" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M257 2A225 225 0 0 0 257 452Z" fill="currentColor" />
          <rect x="247" y="452" width="6" height="85" fill="currentColor" />
          <path d="M267 118A225 225 0 0 1 267 568Z" fill="#E30A17" />
          <rect x="269" y="37" width="6" height="81" fill="#E30A17" />
        </symbol>
        <symbol id="i-bank" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18M15.5 14.5h2" /><path d="M6 6l9-3 2 3" /></symbol>
        <symbol id="i-care" viewBox="0 0 24 24"><path d="M3 12h4l2-4 3 8 2-4h7" /><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10" /></symbol>
        <symbol id="i-gesco" viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></symbol>
        <symbol id="i-green" viewBox="0 0 24 24"><path d="M5 19c0-8 6-14 15-14 0 9-6 15-15 14z" /><path d="M5 19l8-8" /></symbol>
        <symbol id="i-shop" viewBox="0 0 24 24"><path d="M4 9h16l-1.6 10.2a1 1 0 0 1-1 .8H6.6a1 1 0 0 1-1-.8z" /><path d="M8.5 9l3.5-5 3.5 5M9.5 13v3M14.5 13v3" /></symbol>
        <symbol id="i-taxi" viewBox="0 0 24 24"><path d="M5 11l2-5h10l2 5" /><rect x="3" y="11" width="18" height="6" rx="2" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="16.5" cy="17.5" r="1.8" /><path d="M10 3.5h4" /></symbol>
        <symbol id="i-amb" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.5 2.6-6 6-6s6 2.5 6 6" /><circle cx="17.5" cy="9" r="2.4" /><path d="M16.5 14.2c2.8.2 4.5 2.3 4.5 5" /></symbol>
        <symbol id="i-phone" viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></symbol>
        <symbol id="i-qr" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M14 14h3v3M21 14v.01M14 21h7v-4" /></symbol>
        <symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8" /></symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></symbol>
        <symbol id="i-web" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></symbol>
      </defs>
    </svg>
  )
}
