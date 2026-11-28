import { initialStudentProfile, defaultPreferences } from '../data/studentData';
import { STORAGE_KEYS, readStorage, writeStorage } from './storage';

export function getStudentProfile() {
  return readStorage(STORAGE_KEYS.PROFILE, initialStudentProfile);
}

export function updateStudentProfile(updatedProfile) {
  writeStorage(STORAGE_KEYS.PROFILE, updatedProfile);
  return updatedProfile;
}

export function getPreferences() {
  return readStorage(STORAGE_KEYS.PREFERENCES, defaultPreferences);
}

export function updatePreferences(updatedPreferences) {
  writeStorage(STORAGE_KEYS.PREFERENCES, updatedPreferences);
  return updatedPreferences;
}

export function resetStudentProfile() {
  writeStorage(STORAGE_KEYS.PROFILE, initialStudentProfile);
  return initialStudentProfile;
}
