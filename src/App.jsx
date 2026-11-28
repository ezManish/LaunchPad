import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LaunchpadProvider, useLaunchpad } from './context/LaunchpadContext';
import AppShell from './components/layout/AppShell';
import DemoEntry from './pages/DemoEntry';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CompanyDrives from './pages/CompanyDrives';
import DriveDetails from './pages/DriveDetails';
import Applications from './pages/Applications';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

function AppRoutes() {
  const { hasEnteredDemo } = useLaunchpad();

  if (!hasEnteredDemo) {
    return <DemoEntry />;
  }

  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="drives" element={<CompanyDrives />} />
        <Route path="drives/:driveId" element={<DriveDetails />} />
        <Route path="applications" element={<Applications />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LaunchpadProvider>
        <AppRoutes />
      </LaunchpadProvider>
    </BrowserRouter>
  );
}
