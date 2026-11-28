export default function CompanyMark({ initials, brandColor, brandBg, size = 'md' }) {
  return (
    <div
      className={`company-mark ${size === 'sm' ? 'company-mark-sm' : ''}`}
      style={{
        color: brandColor || '#0F172A',
        backgroundColor: brandBg || '#F1F5F9',
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
