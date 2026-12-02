type P = { size?: number; className?: string }

/** WhatsApp glyph, drawn inline so it can sit beside button text. */
export function WhatsAppIcon({ size = 20, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

/** Small brass ornament: a line, a lamp-flame diamond, a line. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className} width="132" height="16" viewBox="0 0 132 16" aria-hidden="true" fill="none">
      <path d="M0 8h52M80 8h52" stroke="currentColor" strokeWidth="1" />
      <path d="M66 1.5c3 3.2 4.6 5 4.6 6.5S69 11.3 66 14.5C63 11.3 61.4 9.5 61.4 8S63 4.7 66 1.5Z" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="56" cy="8" r="1.4" fill="currentColor" />
      <circle cx="76" cy="8" r="1.4" fill="currentColor" />
    </svg>
  )
}
