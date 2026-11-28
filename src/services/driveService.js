import { initialCompanyDrives } from '../data/companyDrives';
import { checkEligibility } from '../utils/eligibility';

export function getCompanyDrives() {
  return initialCompanyDrives;
}

export function getCompanyDriveById(driveId) {
  return initialCompanyDrives.find((drive) => drive.id === driveId) || null;
}

export function getDrivesWithEligibility(studentProfile) {
  return initialCompanyDrives.map((drive) => ({
    ...drive,
    eligibility: checkEligibility(studentProfile, drive),
  }));
}
