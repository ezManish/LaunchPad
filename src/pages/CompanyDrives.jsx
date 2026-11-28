import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  Briefcase,
  LayoutList,
  LayoutGrid,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { useLaunchpad } from '../context/LaunchpadContext';
import { DEPARTMENTS } from '../data/studentData';
import { ELIGIBILITY_STATUS } from '../utils/eligibility';
import { formatDate } from '../utils/formatting';
import CompanyMark from '../components/common/CompanyMark';
import { EligibilityBadge } from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function CompanyDrives() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { drivesWithEligibility, applications, applyToDrive, preferences } = useLaunchpad();

  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [eligibilityFilter, setEligibilityFilter] = useState('ALL');
  const [packageFilter, setPackageFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('deadline-asc');
  const [viewMode, setViewMode] = useState('list');
  const [confirmDrive, setConfirmDrive] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchTerm(q);
  }, [searchParams]);

  const appliedDriveIds = useMemo(
    () => new Set(applications.map((app) => app.driveId)),
    [applications]
  );

  const counts = useMemo(() => {
    return {
      ALL: drivesWithEligibility.length,
      [ELIGIBILITY_STATUS.ELIGIBLE]: drivesWithEligibility.filter(
        (d) => d.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE
      ).length,
      [ELIGIBILITY_STATUS.NOT_ELIGIBLE]: drivesWithEligibility.filter(
        (d) => d.eligibility.status === ELIGIBILITY_STATUS.NOT_ELIGIBLE
      ).length,
      [ELIGIBILITY_STATUS.DEADLINE_PASSED]: drivesWithEligibility.filter(
        (d) => d.eligibility.status === ELIGIBILITY_STATUS.DEADLINE_PASSED
      ).length,
    };
  }, [drivesWithEligibility]);

  const filteredDrives = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return drivesWithEligibility
      .filter((drive) => {
        if (
          !preferences.showIneligibleDrives &&
          drive.eligibility.status === ELIGIBILITY_STATUS.NOT_ELIGIBLE
        ) {
          return false;
        }
        if (
          query &&
          !drive.companyName.toLowerCase().includes(query) &&
          !drive.role.toLowerCase().includes(query)
        ) {
          return false;
        }
        if (deptFilter !== 'ALL' && !drive.eligibleDepartments.includes(deptFilter)) {
          return false;
        }
        if (eligibilityFilter !== 'ALL' && drive.eligibility.status !== eligibilityFilter) {
          return false;
        }
        if (packageFilter === '10+' && drive.ctc < 10) return false;
        if (packageFilter === '20+' && drive.ctc < 20) return false;
        if (packageFilter === '30+' && drive.ctc < 30) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'ctc-desc') return b.ctc - a.ctc;
        if (sortBy === 'ctc-asc') return a.ctc - b.ctc;
        if (sortBy === 'deadline-desc') return new Date(b.deadline) - new Date(a.deadline);
        return new Date(a.deadline) - new Date(b.deadline);
      });
  }, [
    drivesWithEligibility,
    searchTerm,
    deptFilter,
    eligibilityFilter,
    packageFilter,
    sortBy,
    preferences.showIneligibleDrives,
  ]);

  const resetFilters = () => {
    setSearchTerm('');
    setDeptFilter('ALL');
    setEligibilityFilter('ALL');
    setPackageFilter('ALL');
    setSortBy('deadline-asc');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Company Drives</h1>
          <p className="page-description">
            Recruitment opportunities evaluated against your saved academic profile.
          </p>
        </div>

        <div className="segmented-control" role="group" aria-label="View mode">
          <button
            type="button"
            className={`segmented-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <LayoutList size={14} />
            Directory
          </button>
          <button
            type="button"
            className={`segmented-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={14} />
            Cards
          </button>
        </div>
      </div>

      {/* Segmented Eligibility Tabs + Secondary Filters */}
      <div className="toolbar">
        <div className="segmented-control" role="tablist" aria-label="Filter by eligibility">
          {[
            { id: 'ALL', label: 'All Drives' },
            { id: ELIGIBILITY_STATUS.ELIGIBLE, label: 'Eligible' },
            { id: ELIGIBILITY_STATUS.NOT_ELIGIBLE, label: 'Not Eligible' },
            { id: ELIGIBILITY_STATUS.DEADLINE_PASSED, label: 'Closed' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={eligibilityFilter === tab.id}
              className={`segmented-btn ${eligibilityFilter === tab.id ? 'active' : ''}`}
              onClick={() => setEligibilityFilter(tab.id)}
            >
              {tab.label}
              <span className="segmented-count">{counts[tab.id]}</span>
            </button>
          ))}
        </div>

        <div className="toolbar-group">
          <div className="search-box">
            <Search size={14} className="search-box-icon" />
            <input
              type="search"
              className="form-input"
              placeholder="Search company or role..."
              aria-label="Search company or job role"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '155px', height: '34px', padding: '0 10px', fontSize: 'var(--text-xs)' }}
            aria-label="Filter by department"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
          >
            <option value="ALL">All Branches</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '125px', height: '34px', padding: '0 10px', fontSize: 'var(--text-xs)' }}
            aria-label="Filter by salary package"
            value={packageFilter}
            onChange={(e) => setPackageFilter(e.target.value)}
          >
            <option value="ALL">Any CTC</option>
            <option value="10+">10+ LPA</option>
            <option value="20+">20+ LPA</option>
            <option value="30+">30+ LPA</option>
          </select>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '150px', height: '34px', padding: '0 10px', fontSize: 'var(--text-xs)' }}
            aria-label="Sort drives"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="deadline-asc">Deadline: Earliest</option>
            <option value="deadline-desc">Deadline: Latest</option>
            <option value="ctc-desc">CTC: High to Low</option>
            <option value="ctc-asc">CTC: Low to High</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {filteredDrives.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Briefcase}
            title="No matching placement drives"
            description="Adjust your search query or filters to see more opportunities."
            action={
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                Reset Filters
              </button>
            }
          />
        </div>
      ) : viewMode === 'list' ? (
        <section className="card">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company & Role</th>
                  <th>Package</th>
                  <th>Min CGPA</th>
                  <th>Deadline</th>
                  <th>Eligibility</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrives.map((drive) => {
                  const isApplied = appliedDriveIds.has(drive.id);
                  const isEligible = drive.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE;

                  return (
                    <tr
                      key={drive.id}
                      className="clickable-row"
                      onClick={() => navigate(`/drives/${drive.id}`)}
                    >
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <CompanyMark
                            initials={drive.initials}
                            brandColor={drive.brandColor}
                            brandBg={drive.brandBg}
                            size="sm"
                          />
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                              {drive.companyName}
                            </div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                              {drive.role} • {drive.location}
                            </div>
                            {drive.eligibility.status === ELIGIBILITY_STATUS.NOT_ELIGIBLE && (
                              <div style={{ fontSize: '0.7rem', color: 'var(--color-error)', marginTop: '2px' }}>
                                {drive.eligibility.reasons[0]}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="tabular-nums" style={{ fontWeight: 600 }}>
                        {drive.ctcDisplay}
                      </td>
                      <td className="tabular-nums" style={{ color: 'var(--color-text-secondary)' }}>
                        {drive.minCGPA.toFixed(1)}
                      </td>
                      <td className="tabular-nums" style={{ color: 'var(--color-text-secondary)' }}>
                        {formatDate(drive.deadline)}
                      </td>
                      <td>
                        <EligibilityBadge status={drive.eligibility.status} />
                      </td>
                      <td
                        style={{ textAlign: 'right' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          {isApplied ? (
                            <span className="badge badge-success">
                              <CheckCircle2 size={12} />
                              Applied
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              disabled={!isEligible}
                              onClick={() => setConfirmDrive(drive)}
                              title={!isEligible ? drive.eligibility.reasons[0] : 'Apply now'}
                            >
                              Apply
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/drives/${drive.id}`)}
                            aria-label={`View ${drive.companyName} details`}
                          >
                            <ArrowUpRight size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="grid-2">
          {filteredDrives.map((drive) => {
            const isApplied = appliedDriveIds.has(drive.id);
            const isEligible = drive.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE;

            return (
              <article
                key={drive.id}
                className="card"
                style={{
                  padding: 'var(--space-5)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CompanyMark
                        initials={drive.initials}
                        brandColor={drive.brandColor}
                        brandBg={drive.brandBg}
                      />
                      <div>
                        <h2 style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>{drive.companyName}</h2>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                          {drive.role}
                        </div>
                      </div>
                    </div>
                    <EligibilityBadge status={drive.eligibility.status} />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '18px',
                      marginTop: '14px',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--color-surface-subtle)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-text-secondary)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>
                      CTC: <strong className="tabular-nums" style={{ color: 'var(--color-text)' }}>{drive.ctcDisplay}</strong>
                    </span>
                    <span>
                      Min CGPA: <strong className="tabular-nums" style={{ color: 'var(--color-text)' }}>{drive.minCGPA.toFixed(1)}</strong>
                    </span>
                    <span>
                      Due: <strong className="tabular-nums" style={{ color: 'var(--color-text)' }}>{formatDate(drive.deadline)}</strong>
                    </span>
                  </div>

                  {drive.eligibility.status === ELIGIBILITY_STATUS.NOT_ELIGIBLE && (
                    <div
                      style={{
                        marginTop: '10px',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--color-error)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '6px',
                      }}
                    >
                      <AlertCircle size={13} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{drive.eligibility.reasons[0]}</span>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => navigate(`/drives/${drive.id}`)}
                  >
                    Details
                  </button>

                  {isApplied ? (
                    <span className="badge badge-success">
                      <CheckCircle2 size={12} />
                      Applied
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!isEligible}
                      onClick={() => setConfirmDrive(drive)}
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(confirmDrive)}
        title={`Apply to ${confirmDrive?.companyName}?`}
        message={
          confirmDrive
            ? `Submit your placement profile and resume for ${confirmDrive.role} (${confirmDrive.ctcDisplay}).`
            : ''
        }
        confirmLabel="Submit Application"
        onCancel={() => setConfirmDrive(null)}
        onConfirm={() => {
          if (confirmDrive) {
            applyToDrive(confirmDrive);
            setConfirmDrive(null);
          }
        }}
      />
    </div>
  );
}
