import { ArrowRight } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { useLaunchpad } from '../context/LaunchpadContext';

export default function DemoEntry() {
  const { enterDemo, profile } = useLaunchpad();

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg)',
        backgroundImage: 'radial-gradient(#e4e4e7 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: '440px',
          width: '100%',
          padding: '32px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <BrandLogo dark={false} size={34} />

        <h1 style={{ fontSize: '1.375rem', marginTop: '24px' }}>
          Your next opportunity starts here.
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '6px' }}>
          Manage your placement profile, verify drive eligibility in real time, and track every
          application stage.
        </p>

        <div
          style={{
            marginTop: '22px',
            padding: '14px 16px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-surface-subtle)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text)' }}>
              {profile.fullName}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              {profile.studentId} • {profile.department}
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="tabular-nums" style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>
              {profile.cgpa} CGPA
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
              Class of {profile.graduationYear || '2027'}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginTop: '20px' }}
          onClick={enterDemo}
        >
          Continue as {profile.fullName?.split(' ')[0] || 'Student'}
          <ArrowRight size={16} />
        </button>

        <div
          style={{
            marginTop: '16px',
            paddingTop: '14px',
            borderTop: '1px solid var(--color-border)',
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Illustrative Demo Workspace</span>
          <span>LocalStorage Sync</span>
        </div>
      </div>
    </div>
  );
}
