import { useState } from 'react';
import { Bell, Sliders, RotateCcw, UserCheck, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLaunchpad } from '../context/LaunchpadContext';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function Settings() {
  const navigate = useNavigate();
  const { profile, preferences, savePreferences, resetAllDemoData } = useLaunchpad();
  const [formPrefs, setFormPrefs] = useState(preferences);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const togglePref = (key) => {
    setFormPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    savePreferences(formPrefs);
  };

  return (
    <div style={{ maxWidth: '820px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-description">
            Manage your notification preferences, workspace display, and local demo data.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Profile Summary */}
        <section className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <UserCheck size={18} color="var(--color-accent)" />
              <div>
                <h2 className="card-title">Profile Preferences</h2>
                <p className="card-subtitle">Active student identity & academic visibility</p>
              </div>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate('/profile')}>
              Edit Profile
            </button>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Student Name</div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginTop: '2px' }}>{profile.fullName}</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Student ID</div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginTop: '2px' }}>{profile.studentId}</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Department</div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginTop: '2px' }}>{profile.department}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Notification Preferences */}
        <section className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bell size={18} color="var(--color-accent)" />
              <div>
                <h2 className="card-title">Notification Preferences</h2>
                <p className="card-subtitle">Control how placement alerts are surfaced</p>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                key: 'emailNotifications',
                title: 'New Company Drive Alerts',
                desc: 'Notify when a newly posted drive matches your academic eligibility.',
              },
              {
                key: 'deadlineReminders',
                title: 'Application Deadline Reminders',
                desc: 'Highlight upcoming drive cutoffs within 7 days on your dashboard.',
              },
              {
                key: 'statusUpdates',
                title: 'Application Stage Updates',
                desc: 'Show notifications when your application progresses to a new round.',
              },
            ].map((item) => (
              <label
                key={item.key}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  cursor: 'pointer',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--color-surface-subtle)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{item.title}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                    {item.desc}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(formPrefs[item.key])}
                  onChange={() => togglePref(item.key)}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Display Preferences */}
        <section className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sliders size={18} color="var(--color-accent)" />
              <div>
                <h2 className="card-title">Display Preferences</h2>
                <p className="card-subtitle">Adjust density and drive visibility</p>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                cursor: 'pointer',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--color-surface-subtle)',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Compact Workspace Density</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  Slightly tighten spacing across cards and tables.
                </div>
              </div>
              <input
                type="checkbox"
                checked={Boolean(formPrefs.compactDensity)}
                onChange={() => togglePref('compactDensity')}
                style={{ width: '18px', height: '18px', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
              />
            </label>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Show Ineligible Drives in Directory</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  Display drives you are currently ineligible for along with eligibility reasons.
                </div>
              </div>
              <input
                type="checkbox"
                checked={Boolean(formPrefs.showIneligibleDrives)}
                onChange={() => togglePref('showIneligibleDrives')}
                style={{ width: '18px', height: '18px', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
              />
            </label>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}>
              <button type="submit" className="btn btn-accent">
                <Save size={15} />
                Save Preferences
              </button>
            </div>
          </div>
        </section>

        {/* Reset Demo Data */}
        <section className="card" style={{ borderColor: 'var(--color-error-border)' }}>
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <RotateCcw size={18} color="var(--color-error)" />
              <div>
                <h2 className="card-title">Reset Demo Data</h2>
                <p className="card-subtitle">Restore the initial student profile, applications, and preferences</p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => setConfirmResetOpen(true)}
            >
              Reset All Data
            </button>
          </div>
        </section>
      </form>

      <ConfirmDialog
        isOpen={confirmResetOpen}
        title="Reset all demo data?"
        message="This will clear your saved LocalStorage edits, submitted applications, and preferences, restoring the original Launchpad demo dataset."
        confirmLabel="Yes, Reset Data"
        variant="danger"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetAllDemoData();
          setFormPrefs({
            emailNotifications: true,
            deadlineReminders: true,
            statusUpdates: true,
            compactDensity: false,
            showIneligibleDrives: true,
          });
          setConfirmResetOpen(false);
        }}
      />
    </div>
  );
}
