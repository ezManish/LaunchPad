import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import ToastContainer from '../common/ToastContainer';
import { useLaunchpad } from '../../context/LaunchpadContext';

export default function AppShell() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isLoading } = useLaunchpad();

  return (
    <div
      className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${
        mobileOpen ? 'mobile-open' : ''
      }`}
    >
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="app-main">
        <TopHeader
          sidebarCollapsed={sidebarCollapsed}
          onExpandSidebar={() => setSidebarCollapsed(false)}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="app-content">
          {isLoading ? (
            <div className="loading-container" role="status" aria-live="polite">
              <div className="spinner" />
              <span style={{ fontSize: 'var(--text-sm)' }}>Loading Launchpad workspace...</span>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
