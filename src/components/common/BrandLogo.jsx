/**
 * Geometric Launchpad brand mark + wordmark.
 */
export default function BrandLogo({ showWordmark = true, dark = true, size = 30 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={dark ? '#1D3557' : '#0F1D32'}
        />
        <path
          d="M16 6C16 6 21 10 21 17C21 19.1 20.4 20.8 19.6 22L17.4 20.3H14.6L12.4 22C11.6 20.8 11 19.1 11 17C11 10 16 6 16 6Z"
          fill="#FFFFFF"
        />
        <circle cx="16" cy="14.3" r="2.1" fill="#2563EB" />
        <path
          d="M11 16.3L8.4 19.3L11.2 19.7"
          stroke="#93C5FD"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 16.3L23.6 19.3L20.8 19.7"
          stroke="#93C5FD"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 23.2L16 26L17.5 23.2"
          stroke="#F59E0B"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <div className="brand-wordmark">
          <span
            className="brand-title"
            style={{ color: dark ? '#FFFFFF' : '#0F1D32' }}
          >
            LAUNCHPAD
          </span>
          <span
            className="brand-subtitle"
            style={{ color: dark ? '#93C5FD' : '#6B7280' }}
          >
            Campus Placement
          </span>
        </div>
      )}
    </div>
  );
}
