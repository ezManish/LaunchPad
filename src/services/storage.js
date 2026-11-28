export const STORAGE_KEYS = {
  PROFILE: 'launchpad_student_profile_v1',
  APPLICATIONS: 'launchpad_applications_v1',
  PREFERENCES: 'launchpad_preferences_v1',
  SESSION: 'launchpad_demo_session_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function clearLaunchpadStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  });
}
