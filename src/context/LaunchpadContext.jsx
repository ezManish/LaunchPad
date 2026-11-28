import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  getStudentProfile,
  updateStudentProfile,
  getPreferences,
  updatePreferences,
  resetStudentProfile,
} from '../services/profileService';
import { getDrivesWithEligibility } from '../services/driveService';
import {
  getApplications,
  applyToDrive as applyToDriveService,
  updateApplicationStatus as updateAppStatusService,
  resetApplications,
} from '../services/applicationService';
import { getPlacementStatistics } from '../services/analyticsService';
import { calculateProfileCompletion, ELIGIBILITY_STATUS } from '../utils/eligibility';
import { clearLaunchpadStorage, STORAGE_KEYS, readStorage, writeStorage } from '../services/storage';

const LaunchpadContext = createContext(null);

export function LaunchpadProvider({ children }) {
  const [profile, setProfile] = useState(() => getStudentProfile());
  const [applications, setApplications] = useState(() => getApplications());
  const [preferences, setPreferences] = useState(() => getPreferences());
  const [hasEnteredDemo, setHasEnteredDemo] = useState(() =>
    readStorage(STORAGE_KEYS.SESSION, { entered: false }).entered
  );
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 240);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-density',
      preferences.compactDensity ? 'compact' : 'comfortable'
    );
  }, [preferences.compactDensity]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, message, type = 'info', duration = 3800 }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, message, type }]);
      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
    },
    [dismissToast]
  );

  const enterDemo = useCallback(() => {
    writeStorage(STORAGE_KEYS.SESSION, { entered: true });
    setHasEnteredDemo(true);
  }, []);

  const leaveDemo = useCallback(() => {
    writeStorage(STORAGE_KEYS.SESSION, { entered: false });
    setHasEnteredDemo(false);
  }, []);

  const saveProfile = useCallback(
    (nextProfile) => {
      const saved = updateStudentProfile(nextProfile);
      setProfile(saved);
      addToast({
        type: 'success',
        title: 'Profile updated',
        message: 'Eligibility across all company drives has been recalculated.',
      });
      return saved;
    },
    [addToast]
  );

  const savePreferences = useCallback(
    (nextPrefs) => {
      const saved = updatePreferences(nextPrefs);
      setPreferences(saved);
      addToast({
        type: 'success',
        title: 'Preferences saved',
        message: 'Your workspace settings have been updated.',
      });
    },
    [addToast]
  );

  const applyToDrive = useCallback(
    (drive) => {
      const result = applyToDriveService(drive, profile);
      if (!result.success) {
        addToast({
          type: 'error',
          title: 'Application blocked',
          message: result.error,
        });
        return result;
      }
      setApplications(result.applications);
      addToast({
        type: 'success',
        title: 'Application submitted',
        message: `Successfully applied to ${drive.companyName} for ${drive.role}.`,
      });
      return result;
    },
    [profile, addToast]
  );

  const simulateStatusUpdate = useCallback(
    (applicationId, nextStatus, note) => {
      const result = updateAppStatusService(applicationId, nextStatus, note);
      if (result.success) {
        setApplications(result.applications);
        addToast({
          type: 'info',
          title: 'Demo status updated',
          message: `Application moved to "${nextStatus}" (simulated demo update).`,
        });
      }
      return result;
    },
    [addToast]
  );

  const resetAllDemoData = useCallback(() => {
    clearLaunchpadStorage();
    writeStorage(STORAGE_KEYS.SESSION, { entered: true });
    const freshProfile = resetStudentProfile();
    const freshApps = resetApplications();
    const freshPrefs = getPreferences();
    setProfile(freshProfile);
    setApplications(freshApps);
    setPreferences(freshPrefs);
    addToast({
      type: 'success',
      title: 'Demo data restored',
      message: 'All profile, application, and preference records have been reset.',
    });
  }, [addToast]);

  const drivesWithEligibility = useMemo(
    () => getDrivesWithEligibility(profile),
    [profile]
  );

  const profileCompletion = useMemo(
    () => calculateProfileCompletion(profile),
    [profile]
  );

  const analytics = useMemo(
    () => getPlacementStatistics(applications),
    [applications]
  );

  const eligibleDrivesCount = useMemo(
    () =>
      drivesWithEligibility.filter(
        (d) => d.eligibility.status === ELIGIBILITY_STATUS.ELIGIBLE
      ).length,
    [drivesWithEligibility]
  );

  const value = {
    profile,
    applications,
    preferences,
    hasEnteredDemo,
    isLoading,
    toasts,
    drivesWithEligibility,
    eligibleDrivesCount,
    profileCompletion,
    analytics,
    enterDemo,
    leaveDemo,
    saveProfile,
    savePreferences,
    applyToDrive,
    simulateStatusUpdate,
    resetAllDemoData,
    addToast,
    dismissToast,
  };

  return (
    <LaunchpadContext.Provider value={value}>
      {children}
    </LaunchpadContext.Provider>
  );
}

export function useLaunchpad() {
  const ctx = useContext(LaunchpadContext);
  if (!ctx) {
    throw new Error('useLaunchpad must be used inside LaunchpadProvider');
  }
  return ctx;
}
