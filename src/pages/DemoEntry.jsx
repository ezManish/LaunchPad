import { ArrowRight } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { useLaunchpad } from '../context/LaunchpadContext';

export default function DemoEntry() {
  const { enterDemo, profile } = useLaunchpad();

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#F9FAFB',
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
          maxWidth: '400px',
          width: '100%',
          padding: '32px',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <BrandLogo dark={false} size={30} />

        <h1 style={{ fontSize: '1.25rem', marginTop: '24px', fontWeight: 600 }}>
          Sign in to Launchpad
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
          Your next opportunity starts here.
        </p>

        <div
          style={{
            marginTop: '20px',
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-surface-hover)',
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
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '1px' }}>
              {profile.studentId} • {profile.department}
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="tabular-nums" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text)' }}>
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
          style={{ width: '100%', marginTop: '16px' }}
          onClick={enterDemo}
        >
          Continue as {profile.fullName?.split(' ')[0] || 'Student'}
          <ArrowRight size={15} />
        </button>

        <p
          style={{
            marginTop: '16px',
            fontSize: '0.75rem',
            color: 'var(--color-text-subtle)',
            textAlign: 'center',
          }}
        >
          Demo workspace • Data saved locally in browser
        </p>
      </div>
    </div>
  );
}
