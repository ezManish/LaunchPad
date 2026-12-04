import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Briefcase,
} from 'lucide-react';
import { useLaunchpad } from '../context/LaunchpadContext';
import { ELIGIBILITY_STATUS } from '../utils/eligibility';
import { formatDate } from '../utils/formatting';
import CompanyMark from '../components/common/CompanyMark';
import { EligibilityBadge } from '../components/common/StatusBadge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';

export default function DriveDetails() {
  const { driveId } = useParams();
  const navigate = useNavigate();
  const { drivesWithEligibility, profile, applications, applyToDrive } = useLaunchpad();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const drive = useMemo(
    () => drivesWithEligibility.find((d) => d.id === driveId),
    [drivesWithEligibility, driveId]
  );

  const alreadyApplied = useMemo(
    () => applications.some((app) => app.driveId === driveId),
    [applications, driveId]
  );

  if (!drive) {
    return (
      <div className="card">
        <EmptyState
          icon={Briefcase}
          title="Placement drive not found"
          description="The requested recruitment drive may have been removed or the URL is incorrect."
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/drives')}>
              Back to Company Drives
            </button>
          }
        />
      </div>
    );
  }

  const isEligible = drive.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE;

  const criteriaRows = [
    {
      label: 'Minimum CGPA',
      required: `${drive.minCGPA.toFixed(2)}`,
      student: profile.cgpa ? `${Number(profile.cgpa).toFixed(2)}` : 'Not set',
      passed: profile.cgpa !== '' && Number(profile.cgpa) >= drive.minCGPA,
    },
    {
      label: 'Eligible Department',
      required: drive.eligibleDepartments.join(', '),
      student: profile.department || 'Not set',
      passed: drive.eligibleDepartments.includes(profile.department),
    },
    {
      label: 'Maximum Active Backlogs',
      required: `${drive.maxBacklogs}`,
      student: profile.activeBacklogs !== '' ? `${profile.activeBacklogs}` : 'Not set',
      passed: profile.activeBacklogs !== '' && Number(profile.activeBacklogs) <= drive.maxBacklogs,
    },
    {
      label: '10th Percentage',
      required: `${drive.minTenth}%`,
      student: profile.tenthPercentage !== '' ? `${profile.tenthPercentage}%` : 'Not set',
      passed: profile.tenthPercentage !== '' && Number(profile.tenthPercentage) >= drive.minTenth,
    },
    {
      label: '12th Percentage',
      required: `${drive.minTwelfth}%`,
      student: profile.twelfthPercentage !== '' ? `${profile.twelfthPercentage}%` : 'Not set',
      passed: profile.twelfthPercentage !== '' && Number(profile.twelfthPercentage) >= drive.minTwelfth,
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <Link
          to="/drives"
          className="btn btn-ghost btn-sm"
          style={{ paddingLeft: 0, color: 'var(--color-text-secondary)' }}
        >
          <ArrowLeft size={15} />
          Back to Company Drives
        </Link>
      </div>

      {/* Header Card */}
      <section className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <CompanyMark
              initials={drive.initials}
              brandColor={drive.brandColor}
              brandBg={drive.brandBg}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 className="page-title">{drive.companyName}</h1>
                <EligibilityBadge status={drive.eligibility.status} />
              </div>
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                {drive.role} • {drive.ctcDisplay}
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <MapPin size={13} /> {drive.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Calendar size={13} /> Deadline: {formatDate(drive.deadline)}
                </span>
                <span>{drive.jobType}</span>
              </div>
            </div>
          </div>

          <div>
            {alreadyApplied ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/applications')}
              >
                <CheckCircle2 size={16} color="var(--color-success)" />
                Applied — Track Status
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-accent"
                disabled={!isEligible}
                onClick={() => setConfirmOpen(true)}
              >
                Apply Now
              </button>
            )}
          </div>
        </div>

        {/* Eligibility Explanation Box */}
        <div
          className={`alert ${
            drive.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE
              ? 'alert-success'
              : drive.eligibility.status === ELIGIBILITY_STATUS.PROFILE_INCOMPLETE
              ? 'alert-warning'
              : drive.eligibility.status === ELIGIBILITY_STATUS.DEADLINE_PASSED
              ? 'alert-info'
              : 'alert-error'
          }`}
          style={{ marginTop: '20px' }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>
              Eligibility Result: {drive.eligibility.label.toUpperCase()}
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: '16px', listStyle: 'disc' }}>
              {drive.eligibility.reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
            {drive.eligibility.status === ELIGIBILITY_STATUS.PROFILE_INCOMPLETE && (
              <div style={{ marginTop: '8px' }}>
                <Link to="/profile" style={{ fontWeight: 600, textDecoration: 'underline' }}>
                  Update your academic profile
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid-2">
        {/* Criteria Comparison Table */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Eligibility Criteria Comparison</h2>
              <p className="card-subtitle">Required benchmarks vs. your saved profile</p>
            </div>
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Criteria</th>
                  <th>Required</th>
                  <th>Your Profile</th>
                  <th>Check</th>
                </tr>
              </thead>
              <tbody>
                {criteriaRows.map((row) => (
                  <tr key={row.label}>
                    <td style={{ fontWeight: 600 }}>{row.label}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{row.required}</td>
                    <td className="tabular-nums">{row.student}</td>
                    <td>
                      {row.passed ? (
                        <CheckCircle2 size={17} color="var(--color-success)" aria-label="Passed" />
                      ) : (
                        <XCircle size={17} color="var(--color-error)" aria-label="Not met" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Role Overview & Selection Rounds */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Role Overview & Selection Process</h2>
              <p className="card-subtitle">Responsibilities, skills, and interview stages</p>
            </div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '6px' }}>About the Role</h3>
              <p style={{ fontSize: 'var(--text-sm)' }}>{drive.description}</p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '6px' }}>Key Responsibilities</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '18px', listStyle: 'disc', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                {drive.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '8px' }}>Required Skills</h3>
              <div className="tag-list">
                {drive.requiredSkills.map((skill) => {
                  const matched = drive.eligibility.matchedSkills.includes(skill);
                  return (
                    <span
                      key={skill}
                      className="tag"
                      style={
                        matched
                          ? {
                              backgroundColor: 'var(--color-success-bg)',
                              borderColor: 'var(--color-success-border)',
                              color: 'var(--color-success)',
                            }
                          : undefined
                      }
                    >
                      {skill}
                      {matched && ' ✓'}
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '10px' }}>Selection Rounds</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                {drive.rounds.map((round, idx) => (
                  <div key={round} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-surface-hover)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 500,
                        color: 'var(--color-text)',
                      }}
                    >
                      <span
                        className="tabular-nums"
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'var(--color-accent-soft)',
                          color: 'var(--color-accent)',
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {idx + 1}
                      </span>
                      {round}
                    </span>
                    {idx < drive.rounds.length - 1 && (
                      <span style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-xs)' }} aria-hidden="true">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title={`Submit Application to ${drive.companyName}?`}
        message={`Your saved profile (CGPA ${profile.cgpa}, ${profile.department}) and resume (${profile.resume?.fileName || 'No resume'}) will be shared with the placement coordinator.`}
        confirmLabel="Confirm & Apply"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          applyToDrive(drive);
          setConfirmOpen(false);
        }}
      />
    </div>
  );
}
