import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  FileSpreadsheet,
  X,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronRight,
} from 'lucide-react';
import { useLaunchpad } from '../context/LaunchpadContext';
import { APPLICATION_STATUSES } from '../data/applications';
import { formatDate } from '../utils/formatting';
import { ApplicationStatusBadge } from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';

export default function Applications() {
  const navigate = useNavigate();
  const { applications, simulateStatusUpdate } = useLaunchpad();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('updated-desc');
  const [selectedAppId, setSelectedAppId] = useState(null);

  const selectedApp = useMemo(
    () => applications.find((a) => a.id === selectedAppId) || null,
    [applications, selectedAppId]
  );

  const statusCounts = useMemo(() => {
    const active = applications.filter((a) =>
      ['Applied', 'Under Review', 'Shortlisted', 'Assessment', 'Interview'].includes(a.status)
    ).length;
    const selected = applications.filter((a) => a.status === 'Selected').length;
    const rejected = applications.filter((a) => a.status === 'Rejected').length;
    return { ALL: applications.length, ACTIVE: active, Selected: selected, Rejected: rejected };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return applications
      .filter((app) => {
        if (
          query &&
          !app.companyName.toLowerCase().includes(query) &&
          !app.role.toLowerCase().includes(query)
        ) {
          return false;
        }
        if (statusFilter === 'ACTIVE') {
          return ['Applied', 'Under Review', 'Shortlisted', 'Assessment', 'Interview'].includes(app.status);
        }
        if (statusFilter !== 'ALL' && app.status !== statusFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'applied-desc') return new Date(b.appliedDate) - new Date(a.appliedDate);
        if (sortBy === 'applied-asc') return new Date(a.appliedDate) - new Date(b.appliedDate);
        if (sortBy === 'updated-asc') return new Date(a.lastUpdated) - new Date(b.lastUpdated);
        return new Date(b.lastUpdated) - new Date(a.lastUpdated);
      });
  }, [applications, searchTerm, statusFilter, sortBy]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Applications</h1>
          <p className="page-description">
            Click any application row to inspect its stage timeline and upcoming rounds.
          </p>
        </div>
      </div>

      {/* Segmented Filter Tabs + Search */}
      <div className="toolbar">
        <div className="segmented-control" role="tablist" aria-label="Filter applications">
          {[
            { id: 'ALL', label: 'All' },
            { id: 'ACTIVE', label: 'In Pipeline' },
            { id: 'Selected', label: 'Selected' },
            { id: 'Rejected', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={`segmented-btn ${statusFilter === tab.id ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab.id)}
            >
              {tab.label}
              <span className="segmented-count">{statusCounts[tab.id]}</span>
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
              aria-label="Search applications"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '175px', height: '34px', padding: '0 10px', fontSize: 'var(--text-xs)' }}
            aria-label="Sort applications"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="updated-desc">Updated: Newest</option>
            <option value="updated-asc">Updated: Oldest</option>
            <option value="applied-desc">Applied: Newest</option>
            <option value="applied-asc">Applied: Oldest</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <section className="card">
        {filteredApplications.length === 0 ? (
          <EmptyState
            icon={FileSpreadsheet}
            title="No applications found"
            description="No applications match your current filter."
            action={
              applications.length === 0 ? (
                <button type="button" className="btn btn-primary" onClick={() => navigate('/drives')}>
                  Explore Drives
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('ALL');
                  }}
                >
                  Clear Filters
                </button>
              )
            }
          />
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company & Role</th>
                  <th>Applied</th>
                  <th>Status</th>
                  <th>Updated</th>
                  <th>Next Milestone</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="clickable-row"
                    onClick={() => setSelectedAppId(app.id)}
                  >
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                        {app.companyName}
                        {app.isSimulated && (
                          <span
                            className="badge badge-info"
                            style={{ marginLeft: '8px', fontSize: '0.6875rem', padding: '0 6px' }}
                          >
                            Demo Sim
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        {app.role} • {app.ctcDisplay}
                      </div>
                    </td>
                    <td className="tabular-nums" style={{ color: 'var(--color-text-secondary)' }}>
                      {formatDate(app.appliedDate)}
                    </td>
                    <td>
                      <ApplicationStatusBadge status={app.status} />
                    </td>
                    <td className="tabular-nums" style={{ color: 'var(--color-text-secondary)' }}>
                      {formatDate(app.lastUpdated)}
                    </td>
                    <td style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', maxWidth: '240px' }}>
                      {app.upcomingRound || '—'}
                    </td>
                    <td style={{ textAlign: 'right', color: 'var(--color-text-subtle)' }}>
                      <ChevronRight size={15} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Right-Side Slide-Over Drawer for Timeline */}
      {selectedApp && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-app-title"
          onClick={() => setSelectedAppId(null)}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h2 id="drawer-app-title" className="card-title" style={{ fontSize: 'var(--text-lg)' }}>
                    {selectedApp.companyName}
                  </h2>
                  <ApplicationStatusBadge status={selectedApp.status} />
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  {selectedApp.role} • {selectedApp.ctcDisplay}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedAppId(null)}
                aria-label="Close application drawer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-surface-subtle)',
                  marginBottom: '22px',
                  fontSize: 'var(--text-xs)',
                }}
              >
                <div>
                  <div style={{ color: 'var(--color-text-muted)' }}>Applied On</div>
                  <div className="tabular-nums" style={{ fontWeight: 600, marginTop: '2px' }}>
                    {formatDate(selectedApp.appliedDate)}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--color-text-muted)' }}>Location</div>
                  <div style={{ fontWeight: 600, marginTop: '2px' }}>{selectedApp.location}</div>
                </div>
              </div>

              <h3 style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                Stage History
              </h3>

              <div className="timeline">
                {selectedApp.history.map((item, idx) => {
                  const isLast = idx === selectedApp.history.length - 1;
                  const stateClass =
                    item.stage === 'Rejected'
                      ? 'rejected'
                      : item.completed
                      ? 'completed'
                      : 'current';

                  return (
                    <div key={`${item.stage}-${idx}`} className={`timeline-step ${stateClass}`}>
                      <div className="timeline-marker">
                        <div className="timeline-dot">
                          {item.stage === 'Rejected' ? (
                            <XCircle size={12} />
                          ) : item.completed ? (
                            <CheckCircle2 size={12} />
                          ) : (
                            <Clock size={12} />
                          )}
                        </div>
                        {!isLast && <div className="timeline-line" />}
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>
                            {item.stage}
                          </strong>
                          <span className="tabular-nums" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                            {formatDate(item.date)}
                          </span>
                        </div>
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                          {item.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Demo Simulation Controls */}
              <div
                style={{
                  marginTop: '28px',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface-hover)',
                }}
              >
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-text)' }}>
                  Demo Simulation
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px', marginBottom: '10px' }}>
                  Simulate status progression (clearly labeled as demo data):
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {APPLICATION_STATUSES.map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`btn btn-sm ${
                        selectedApp.status === status ? 'btn-primary' : 'btn-secondary'
                      }`}
                      disabled={selectedApp.status === status}
                      onClick={() => simulateStatusUpdate(selectedApp.id, status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate(`/drives/${selectedApp.driveId}`)}
              >
                View Drive
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedAppId(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
