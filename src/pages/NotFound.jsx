import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="card" style={{ padding: '64px 24px', textAlign: 'center', maxWidth: '540px', margin: '32px auto' }}>
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--color-accent-soft)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
        }}
      >
        <Compass size={26} />
      </div>
      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-accent)', letterSpacing: '0.08em' }}>
        404 — PAGE NOT FOUND
      </div>
      <h1 style={{ fontSize: 'var(--text-2xl)', marginTop: '8px' }}>
        We could not find that page
      </h1>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '8px', marginBottom: '24px' }}>
        The route you entered does not exist in Launchpad. Return to your dashboard to continue.
      </p>
      <Link to="/dashboard" className="btn btn-primary">
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
    </div>
  );
}
