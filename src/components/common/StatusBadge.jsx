import { ELIGIBILITY_STATUS } from '../../utils/eligibility';

const ELIGIBILITY_BADGE_MAP = {
  [ELIGIBILITY_STATUS.ELIGIBLE]: {
    className: 'badge-success',
    text: 'Eligible',
  },
  [ELIGIBILITY_STATUS.NOT_ELIGIBLE]: {
    className: 'badge-error',
    text: 'Not Eligible',
  },
  [ELIGIBILITY_STATUS.PROFILE_INCOMPLETE]: {
    className: 'badge-warning',
    text: 'Profile Incomplete',
  },
  [ELIGIBILITY_STATUS.DEADLINE_PASSED]: {
    className: 'badge-neutral',
    text: 'Deadline Passed',
  },
};

const APPLICATION_BADGE_MAP = {
  Applied: { className: 'badge-neutral' },
  'Under Review': { className: 'badge-info' },
  Shortlisted: { className: 'badge-accent' },
  Assessment: { className: 'badge-warning' },
  Interview: { className: 'badge-accent' },
  Selected: { className: 'badge-success' },
  Rejected: { className: 'badge-error' },
};

export function EligibilityBadge({ status }) {
  const cfg = ELIGIBILITY_BADGE_MAP[status] || ELIGIBILITY_BADGE_MAP[ELIGIBILITY_STATUS.NOT_ELIGIBLE];
  return (
    <span className={`badge ${cfg.className}`}>
      <span className="status-dot" aria-hidden="true" />
      {cfg.text}
    </span>
  );
}

export function ApplicationStatusBadge({ status }) {
  const cfg = APPLICATION_BADGE_MAP[status] || APPLICATION_BADGE_MAP.Applied;
  return (
    <span className={`badge ${cfg.className}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
