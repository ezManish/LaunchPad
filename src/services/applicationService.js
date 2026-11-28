import { initialApplications, APPLICATION_STATUSES } from '../data/applications';
import { STORAGE_KEYS, readStorage, writeStorage } from './storage';
import { checkEligibility, ELIGIBILITY_STATUS } from '../utils/eligibility';

export function getApplications() {
  return readStorage(STORAGE_KEYS.APPLICATIONS, initialApplications);
}

export function hasAppliedToDrive(driveId, applications = getApplications()) {
  return applications.some((app) => app.driveId === driveId);
}

export function applyToDrive(drive, studentProfile) {
  const existing = getApplications();

  if (hasAppliedToDrive(drive.id, existing)) {
    return {
      success: false,
      error: `You have already applied to ${drive.companyName} (${drive.role}).`,
    };
  }

  const eligibility = checkEligibility(studentProfile, drive);
  if (eligibility.status !== ELIGIBILITY_STATUS.ELIGIBLE) {
    return {
      success: false,
      error: eligibility.reasons[0] || 'You are not eligible to apply for this drive.',
    };
  }

  const today = new Date().toISOString().split('T')[0];
  const newApplication = {
    id: `app-${Date.now()}`,
    driveId: drive.id,
    companyName: drive.companyName,
    role: drive.role,
    ctcDisplay: drive.ctcDisplay,
    location: drive.location,
    appliedDate: today,
    lastUpdated: today,
    status: 'Applied',
    upcomingRound: drive.rounds?.[0] ? `Upcoming: ${drive.rounds[0]}` : 'Awaiting shortlisting',
    isSimulated: false,
    history: [
      {
        stage: 'Applied',
        date: today,
        note: `Application submitted with ${studentProfile.resume?.fileName || 'profile'}.`,
        completed: true,
      },
    ],
  };

  const updated = [newApplication, ...existing];
  writeStorage(STORAGE_KEYS.APPLICATIONS, updated);

  return {
    success: true,
    application: newApplication,
    applications: updated,
  };
}

export function updateApplicationStatus(applicationId, nextStatus, note = '') {
  if (!APPLICATION_STATUSES.includes(nextStatus)) {
    return { success: false, error: 'Invalid application status.' };
  }

  const existing = getApplications();
  const today = new Date().toISOString().split('T')[0];

  const updated = existing.map((app) => {
    if (app.id !== applicationId) return app;

    const updatedHistory = [
      ...app.history.map((item) => ({ ...item, completed: true })),
      {
        stage: nextStatus,
        date: today,
        note: note || `Simulated demo progression to ${nextStatus}.`,
        completed: nextStatus === 'Selected' || nextStatus === 'Rejected',
      },
    ];

    return {
      ...app,
      status: nextStatus,
      lastUpdated: today,
      isSimulated: true,
      upcomingRound:
        nextStatus === 'Selected'
          ? 'Offer extended (Demo Simulation)'
          : nextStatus === 'Rejected'
          ? 'Process concluded (Demo Simulation)'
          : `Next stage after ${nextStatus} (Demo Simulation)`,
      history: updatedHistory,
    };
  });

  writeStorage(STORAGE_KEYS.APPLICATIONS, updated);
  return { success: true, applications: updated };
}

export function resetApplications() {
  writeStorage(STORAGE_KEYS.APPLICATIONS, initialApplications);
  return initialApplications;
}
