import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCheck,
  Briefcase,
  FileSpreadsheet,
  BarChart3,
  Settings,
  PanelLeftClose,
  LogOut,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useLaunchpad } from '../../context/LaunchpadContext';
import { getInitials } from '../../utils/formatting';

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const { profile, eligibleDrivesCount, applications, leaveDemo } = useLaunchpad();
  const navigate = useNavigate();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/profile', label: 'My Profile', icon: UserCheck },
    {
      to: '/drives',
      label: 'Company Drives',
      icon: Briefcase,
      badge: eligibleDrivesCount,
    },
    {
      to: '/applications',
      label: 'My Applications',
      icon: FileSpreadsheet,
      badge: applications.length,
    },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className="sidebar" aria-label="Primary navigation">
        <div className="sidebar-header">
          <NavLink
            to="/dashboard"
            className="brand-link"
            onClick={onCloseMobile}
          >
            <BrandLogo showWordmark={!collapsed} size={28} />
          </NavLink>

          {!collapsed && (
            <button
              type="button"
              className="sidebar-collapse-btn"
              onClick={onToggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose size={16} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Menu</div>
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onCloseMobile}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              title={collapsed ? label : undefined}
            >
              <Icon size={16} style={{ flexShrink: 0 }} />
              <span className="nav-label">{label}</span>
              {typeof badge === 'number' && (
                <span className="nav-badge">{badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-user-card"
            onClick={() => {
              navigate('/profile');
              onCloseMobile();
            }}
            title="View student profile"
          >
            <div className="user-avatar">
              {getInitials(profile.fullName)}
            </div>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">{profile.fullName || 'Student'}</div>
              <div className="sidebar-user-dept">
                {profile.studentId || 'Student'} • CGPA {profile.cgpa || '—'}
              </div>
            </div>
          </button>

          {!collapsed && (
            <button
              type="button"
              onClick={leaveDemo}
              className="nav-item"
              style={{ width: '100%', marginTop: '4px', color: 'var(--color-text-muted)' }}
            >
              <LogOut size={15} />
              <span className="nav-label">Demo Screen</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
