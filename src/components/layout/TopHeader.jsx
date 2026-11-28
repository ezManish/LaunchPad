import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  PanelLeftOpen,
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useLaunchpad } from '../../context/LaunchpadContext';
import { getInitials } from '../../utils/formatting';

const ROUTE_TITLES = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview' },
  '/profile': { title: 'My Profile', subtitle: 'Academic & Resume' },
  '/drives': { title: 'Company Drives', subtitle: 'Recruitment Directory' },
  '/applications': { title: 'My Applications', subtitle: 'Pipeline Tracker' },
  '/analytics': { title: 'Analytics', subtitle: 'Campus Placement Stats' },
  '/settings': { title: 'Settings', subtitle: 'Preferences' },
};

export default function TopHeader({
  sidebarCollapsed,
  onExpandSidebar,
  onOpenMobileMenu,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, applications, drivesWithEligibility, leaveDemo } = useLaunchpad();

  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const notifRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const routeMeta = location.pathname.startsWith('/drives/')
    ? { title: 'Company Drives', subtitle: 'Drive Details' }
    : ROUTE_TITLES[location.pathname] || {
        title: 'Launchpad',
        subtitle: 'Workspace',
      };

  const handleHeaderSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/drives?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  const notifications = [
    ...applications
      .filter((app) => ['Interview', 'Assessment', 'Shortlisted', 'Selected'].includes(app.status))
      .slice(0, 3)
      .map((app) => ({
        id: app.id,
        title: `${app.companyName} — ${app.status}`,
        detail: app.upcomingRound || `Updated on ${app.lastUpdated}`,
        to: '/applications',
        type: app.status === 'Selected' ? 'success' : 'info',
      })),
    ...drivesWithEligibility
      .filter((d) => d.driveStatus === 'Closing Soon')
      .slice(0, 2)
      .map((d) => ({
        id: d.id,
        title: `${d.companyName} closing soon`,
        detail: `Deadline: ${d.deadline}`,
        to: `/drives/${d.id}`,
        type: 'warning',
      })),
  ];

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={16} />
        </button>

        {sidebarCollapsed && (
          <button
            type="button"
            className="desktop-expand-btn"
            onClick={onExpandSidebar}
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen size={16} />
          </button>
        )}

        <div className="header-breadcrumb">
          <span className="header-page-title">{routeMeta.title}</span>
          <span className="header-page-sep" aria-hidden="true">/</span>
          <span className="header-page-subtitle">{routeMeta.subtitle}</span>
        </div>
      </div>

      <div className="header-actions">
        <form className="header-search" onSubmit={handleHeaderSearch}>
          <Search size={14} className="header-search-icon" />
          <input
            type="search"
            className="header-search-input"
            placeholder="Jump to drive..."
            aria-label="Search company drives"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="dropdown-wrapper" ref={notifRef}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setMenuOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell size={15} />
            {notifications.length > 0 && <span className="notification-dot" />}
          </button>

          {notifOpen && (
            <div className="dropdown-menu" role="region" aria-label="Notifications">
              <div className="dropdown-header">
                <span>Notifications</span>
                <span style={{ color: 'var(--color-text-muted)' }}>{notifications.length}</span>
              </div>
              <div className="dropdown-list">
                {notifications.length === 0 ? (
                  <div style={{ padding: '20px', textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                    You are all caught up.
                  </div>
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(item.to);
                      }}
                    >
                      {item.type === 'success' ? (
                        <CheckCircle2 size={15} color="var(--color-success)" style={{ marginTop: 2, flexShrink: 0 }} />
                      ) : (
                        <Clock size={15} color="var(--color-accent)" style={{ marginTop: 2, flexShrink: 0 }} />
                      )}
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}>
                          {item.title}
                        </div>
                        <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)', marginTop: 2 }}>
                          {item.detail}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="dropdown-wrapper" ref={menuRef}>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-label="Account menu"
            aria-expanded={menuOpen}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: '2px 8px 2px 2px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <div className="user-avatar user-avatar-sm">
              {getInitials(profile.fullName)}
            </div>
            <span
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                color: 'var(--color-text)',
                maxWidth: '100px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {profile.fullName?.split(' ')[0] || 'Student'}
            </span>
          </button>

          {menuOpen && (
            <div className="dropdown-menu dropdown-menu-sm">
              <div className="dropdown-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                <span style={{ fontSize: 'var(--text-sm)' }}>{profile.fullName}</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 400 }}>
                  {profile.studentId}
                </span>
              </div>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/profile');
                }}
              >
                <User size={14} />
                <span>My Profile</span>
              </button>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/settings');
                }}
              >
                <Settings size={14} />
                <span>Settings</span>
              </button>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setMenuOpen(false);
                  leaveDemo();
                }}
              >
                <LogOut size={14} />
                <span>Exit to Welcome</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
