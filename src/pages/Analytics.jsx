import { Info } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useLaunchpad } from '../context/LaunchpadContext';

const CHART_COLORS = ['#2563EB', '#0D9488', '#16A34A', '#F59E0B', '#6366F1', '#0284C7', '#EF4444'];

export default function Analytics() {
  const { analytics } = useLaunchpad();
  const {
    overview,
    departmentStats,
    companyDistribution,
    packageDistribution,
    applicationStatusDistribution,
  } = analytics;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Placement Analytics</h1>
          <p className="page-description">
            Campus placement outcomes and compensation distribution for {overview.academicYear}.
          </p>
        </div>
        <div className="demo-pill">
          <Info size={13} color="var(--color-accent)" />
          Illustrative Demo Dataset
        </div>
      </div>

      {/* Unified Metric Strip */}
      <section className="metric-strip" aria-label="Campus placement summary">
        <div className="metric-cell" style={{ borderTop: '3px solid var(--color-primary)' }}>
          <div className="metric-label">Registered Students</div>
          <div className="metric-value">{overview.totalRegisteredStudents}</div>
          <div className="metric-sub">{overview.totalPlacedStudents} placed</div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid var(--color-teal)' }}>
          <div className="metric-label">Placement Rate</div>
          <div className="metric-value" style={{ color: 'var(--color-teal)' }}>{overview.placementRate}%</div>
          <div className="metric-sub">Across 5 departments</div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid var(--color-accent)' }}>
          <div className="metric-label">Highest Package</div>
          <div className="metric-value" style={{ color: 'var(--color-accent)' }}>{overview.highestPackage} LPA</div>
          <div className="metric-sub">Avg {overview.averagePackage} LPA • Med {overview.medianPackage} LPA</div>
        </div>

        <div className="metric-cell" style={{ borderTop: '3px solid #f59e0b' }}>
          <div className="metric-label">Recruiting Companies</div>
          <div className="metric-value">{overview.totalRecruitingCompanies}</div>
          <div className="metric-sub">Active campus recruiters</div>
        </div>
      </section>

      {/* Charts Row 1 */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-5)' }}>
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Department Placements (Demo)</h2>
          </div>
          <div className="card-body">
            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentStats} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                  <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={{ stroke: '#E4E4E7' }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#F4F4F5' }}
                    contentStyle={{
                      borderRadius: '7px',
                      border: '1px solid #E4E4E7',
                      boxShadow: '0 6px 16px rgba(24, 24, 27, 0.08)',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="registered" name="Registered" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="placed" name="Placed" fill="#2563EB" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Package Distribution (Demo)</h2>
          </div>
          <div className="card-body">
            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={packageDistribution} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={{ stroke: '#E4E4E7' }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#F4F4F5' }}
                    contentStyle={{
                      borderRadius: '7px',
                      border: '1px solid #E4E4E7',
                      boxShadow: '0 6px 16px rgba(24, 24, 27, 0.08)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="students" name="Placed Students" fill="#0D9488" radius={[4, 4, 0, 0]} maxBarSize={42} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>

      {/* Charts Row 2 */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-5)' }}>
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Top Recruiting Companies (Demo)</h2>
          </div>
          <div className="card-body">
            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={companyDistribution}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="company" tick={{ fontSize: 11, fill: '#18181B' }} width={72} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#F4F4F5' }}
                    contentStyle={{
                      borderRadius: '7px',
                      border: '1px solid #E4E4E7',
                      boxShadow: '0 6px 16px rgba(24, 24, 27, 0.08)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="offers" name="Offers" fill="#1D3557" radius={[0, 4, 4, 0]} maxBarSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Your Application Status</h2>
          </div>
          <div className="card-body">
            {applicationStatusDistribution.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                Submit applications to view your pipeline breakdown.
              </div>
            ) : (
              <div style={{ width: '100%', height: 270 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={applicationStatusDistribution}
                      dataKey="count"
                      nameKey="status"
                      cx="50%"
                      cy="48%"
                      innerRadius={54}
                      outerRadius={86}
                      paddingAngle={3}
                    >
                      {applicationStatusDistribution.map((entry, idx) => (
                        <Cell key={entry.status} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: '7px',
                        border: '1px solid #E4E4E7',
                        boxShadow: '0 6px 16px rgba(24, 24, 27, 0.08)',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Department Summary Table */}
      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Department Breakdown (Demo)</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Registered</th>
                <th>Placed</th>
                <th>Placement %</th>
                <th>Average CTC</th>
                <th>Highest CTC</th>
              </tr>
            </thead>
            <tbody>
              {departmentStats.map((dept) => (
                <tr key={dept.department}>
                  <td style={{ fontWeight: 600 }}>{dept.fullName}</td>
                  <td className="tabular-nums">{dept.registered}</td>
                  <td className="tabular-nums">{dept.placed}</td>
                  <td className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-success)' }}>
                    {dept.placementRate}%
                  </td>
                  <td className="tabular-nums">{dept.avgPackage} LPA</td>
                  <td className="tabular-nums" style={{ fontWeight: 600 }}>{dept.highestPackage} LPA</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
