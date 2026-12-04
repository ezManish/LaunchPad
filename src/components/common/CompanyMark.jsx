/**
 * Minimal, crisp geometric SVG marks for partner companies with clean monogram fallback.
 */
function CompanyGlyph({ initials, color }) {
  switch (initials) {
    case 'MS': // 4-pane grid
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="6.5" height="6.5" rx="1" fill="#F25022" />
          <rect x="10" y="1.5" width="6.5" height="6.5" rx="1" fill="#7FBA00" />
          <rect x="1.5" y="10" width="6.5" height="6.5" rx="1" fill="#00A4EF" />
          <rect x="10" y="10" width="6.5" height="6.5" rx="1" fill="#FFB900" />
        </svg>
      );
    case 'AD': // Geometric A
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M9 2.5L15.5 15.5H12.3L9 8.6L5.7 15.5H2.5L9 2.5Z" fill={color} />
          <path d="M7.4 13H10.6L9 10L7.4 13Z" fill={color} />
        </svg>
      );
    case 'AZ': // Monogram + smile arc
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M5.5 10.5L9 3.5L12.5 10.5M6.7 8.5H11.3" stroke="#111827" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 13.5C6.8 15.3 11.2 15.3 14 13.3" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'RZ': // Diagonal fintech slash
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4.5 14L8.2 4H12.8L9.1 14H4.5Z" fill={color} />
          <path d="M10.5 14L12.4 9H14.8L12.9 14H10.5Z" fill="#0D9488" />
        </svg>
      );
    case 'AT': // Twin architectural peaks
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M5.2 14.5H2.8L6.6 7.8C7.1 7 8 7.1 8.3 7.9L9.8 11.6L5.2 14.5Z" fill="#2684FF" />
          <path d="M9.4 3.5C8.5 5.4 8.7 7.6 9.9 9.5L12.3 14.5H15.2L9.4 3.5Z" fill={color} />
        </svg>
      );
    case 'AC': // Forward chevron
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M5 4L13 9L5 14" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'DL': // D + green dot
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4H7.8C10.5 4 12.2 5.9 12.2 9C12.2 12.1 10.5 14 7.8 14H4V4Z" stroke="#111827" strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="14.5" cy="13.2" r="1.8" fill={color} />
        </svg>
      );
    default:
      return <span>{initials}</span>;
  }
}

export default function CompanyMark({ initials, brandColor, size = 'md' }) {
  return (
    <div
      className={`company-mark ${size === 'sm' ? 'company-mark-sm' : ''}`}
      style={{
        color: brandColor || '#111827',
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--color-border)',
      }}
      aria-hidden="true"
    >
      <CompanyGlyph initials={initials} color={brandColor || '#111827'} />
    </div>
  );
}
