import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useLaunchpad } from '../context/LaunchpadContext';
import { ELIGIBILITY_STATUS } from '../utils/eligibility';
import { formatDate, getDaysRemaining } from '../utils/formatting';
import CompanyMark from '../components/common/CompanyMark';
import { ApplicationStatusBadge, EligibilityBadge } from '../components/common/StatusBadge';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    profile,
    drivesWithEligibility,
    eligibleDrivesCount,
    applications,
    profileCompletion,
    analytics,
  } = useLaunchpad();

  const openDrives = useMemo(
    () =>
      drivesWithEligibility.filter(
        (d) => d.eligibility.status !== ELIGIBILITY_STATUS.DEADLINE_PASSED
      ),
    [drivesWithEligibility]
  );

  const appliedDriveIds = useMemo(
    () => new Set(applications.map((a) => a.driveId)),
    [applications]
  );

  const upcomingDeadlines = useMemo(
    () =>
      openDrives
        .slice()
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .slice(0, 4),
    [openDrives]
  );

  const recommendedDrives = useMemo(
    () =>
      drivesWithEligibility
        .filter(
          (d) =>
            d.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE &&
            !appliedDriveIds.has(d.id)
        )
        .sort((a, b) => b.ctc - a.ctc)
        .slice(0, 4),
    [drivesWithEligibility, appliedDriveIds]
  );

  const recentApplications = useMemo(
    () =>
      applications
        .slice()
        .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
        .slice(0, 4),
    [applications]
  );

  const selectedCount = applications.filter((a) => a.status === 'Selected').length;
  const activePipelineCount = applications.filter((a) =>
    ['Shortlisted', 'Assessment', 'Interview'].includes(appStatus(a))
  ).length;

  function appStatus(a) {
    return a.status;
  }

  return (
    <div>
      {/* Compact Editorial Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {profile.fullName?.split(' ')[0] || 'Student'}
          </h1>
          <p className="page-description">
            {profile.department} • Class of {profile.graduationYear || '2027'} • CGPA{' '}
            <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-text)' }}>
              {profile.cgpa || '—'}
            </span>
          </p>
        </div>

        <div className="page-actions">
          <Link to="/profile" className="btn btn-secondary">
            Profile {profileCompletion.percentage}%
          </Link>
          <Link to="/drives" className="btn btn-primary">
            Explore Drives
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Unified 4-Column Metric Strip with Purposeful Color Accents */}
      <section className="metric-strip" aria-label="Key placement metrics">
        <div className="metric-cell" style={{ borderTop: '3px solid var(--color-accent)' }}>
          <div className="metric-label">
            <span>Eligible Opportunities</span>
          </div>
          <div className="metric-value" style={{ color: 'var(--color-accent)' }}>{eligibleDrivesCount}</div>
          <div className="metric-sub">of {openDrives.length} open drives</div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid #6366f1' }}>
          <div className="metric-label">
            <span>Submitted Applications</span>
          </div>
          <div className="metric-value">{applications.length}</div>
          <div className="metric-sub">{activePipelineCount} in active rounds</div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid var(--color-teal)' }}>
          <div className="metric-label">
            <span>Selection Status</span>
          </div>
          <div className="metric-value" style={{ color: selectedCount > 0 ? 'var(--color-success)' : 'var(--color-text)' }}>
            {selectedCount > 0 ? `${selectedCount} Offer` : 'In Progress'}
          </div>
          <div className="metric-sub">
            {selectedCount > 0 ? 'Provisional offer extended' : 'Active placement cycle'}
          </div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid #f59e0b' }}>
          <div className="metric-label">
            <span>Profile Readiness</span>
            <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-text)' }}>
              {profileCompletion.percentage}%
            </span>
          </div>
          <div style={{ marginTop: '6px' }}>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${profileCompletion.percentage}%` }}
              />
            </div>
          </div>
          <div className="metric-sub" style={{ marginTop: '4px' }}>
            {profileCompletion.percentage === 100
              ? 'All placement fields complete'
              : `${profileCompletion.pendingItems.length} item(s) pending`}
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <div className="grid-dashboard-main">
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Recommended Eligible Drives */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recommended Eligible Drives</h2>
              <Link
                to="/drives"
                style={{ fontSize: 'var(--text-xs)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                All drives
                <ChevronRight size={14} />
              </Link>
            </div>

            {recommendedDrives.length === 0 ? (
              <div className="card-body">
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                  You have applied to all currently eligible drives, or your profile needs updates.{' '}
                  <Link to="/drives" style={{ fontWeight: 600 }}>
                    View directory
                  </Link>
                </p>
              </div>
            ) : (
              <div>
                {recommendedDrives.map((drive) => (
                  <div
                    key={drive.id}
                    className="list-row"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/drives/${drive.id}`)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <CompanyMark
                        initials={drive.initials}
                        brandColor={drive.brandColor}
                        brandBg={drive.brandBg}
                        size="sm"
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>
                          {drive.companyName}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {drive.role} • {drive.location}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div className="tabular-nums" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                          {drive.ctcDisplay}
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                          Due {formatDate(drive.deadline)}
                        </div>
                      </div>
                      <EligibilityBadge status={drive.eligibility.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Application Pipeline Chart */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Application Pipeline</h2>
              <Link
                to="/applications"
                style={{ fontSize: 'var(--text-xs)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                Manage
                <ChevronRight size={14} />
              </Link>
            </div>
            <div className="card-body">
              {analytics.applicationStatusDistribution.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                  No applications submitted yet.
                </div>
              ) : (
                <div style={{ width: '100%', height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analytics.applicationStatusDistribution}
                      margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                      <XAxis
                        dataKey="status"
                        tick={{ fontSize: 11, fill: '#71717A' }}
                        axisLine={{ stroke: '#E4E4E7' }}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 11, fill: '#71717A' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: '#F4F4F5' }}
                        contentStyle={{
                          borderRadius: '7px',
                          border: '1px solid #E4E4E7',
                          boxShadow: '0 6px 16px rgba(24, 24, 27, 0.08)',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" name="Applications" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={36} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Upcoming Deadlines */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Upcoming Deadlines</h2>
            </div>
            <div>
              {upcomingDeadlines.length === 0 ? (
                <div className="card-body">
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                    No upcoming deadlines.
                  </p>
                </div>
              ) : (
                upcomingDeadlines.map((drive) => {
                  const daysLeft = getDaysRemaining(drive.deadline);
                  return (
                    <div
                      key={drive.id}
                      className="list-row"
                      style={{ cursor: 'pointer', padding: '12px 20px' }}
                      onClick={() => navigate(`/drives/${drive.id}`)}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>
                          {drive.companyName}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {drive.role}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div
                          className="tabular-nums"
                          style={{
                            fontSize: 'var(--text-xs)',
                            fontWeight: 600,
                            color: daysLeft <= 7 ? 'var(--color-warning)' : 'var(--color-text)',
                          }}
                        >
                          {daysLeft === 0 ? 'Today' : `${daysLeft}d left`}
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                          {formatDate(drive.deadline)}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Recent Application Activity */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Activity</h2>
              <Link
                to="/applications"
                style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
              >
                View all
              </Link>
            </div>
            <div>
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="list-row"
                  style={{ flexDirection: 'column', alignItems: 'stretch', gap: '4px', padding: '12px 20px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>
                      {app.companyName}
                    </span>
                    <ApplicationStatusBadge status={app.status} />
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    {app.upcomingRound || `${app.role} • ${formatDate(app.lastUpdated)}`}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
