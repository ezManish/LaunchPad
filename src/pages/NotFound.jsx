import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{ padding: '64px 24px', textAlign: 'center', maxWidth: '460px', margin: '32px auto' }}>
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-surface-subtle)',
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 14px',
        }}
      >
        <Compass size={20} />
      </div>
      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
        404
      </div>
      <h1 style={{ fontSize: 'var(--text-xl)', marginTop: '4px' }}>
        Page not found
      </h1>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '6px', marginBottom: '20px' }}>
        The route you entered does not exist in Launchpad.
      </p>
      <Link to="/dashboard" className="btn btn-primary">
        <ArrowLeft size={15} />
        Back to Dashboard
      </Link>
    </div>
  );
}
