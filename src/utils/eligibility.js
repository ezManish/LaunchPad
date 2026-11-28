/**
 * Eligibility Engine for Launchpad
 * Evaluates a student's saved placement profile against a company drive's criteria.
 */

export const ELIGIBILITY_STATUS = {
  ELIGIBLE: 'ELIGIBLE',
  NOT_ELIGIBLE: 'NOT_ELIGIBLE',
  PROFILE_INCOMPLETE: 'PROFILE_INCOMPLETE',
  DEADLINE_PASSED: 'DEADLINE_PASSED',
};

/**
 * Checks whether the drive deadline has passed relative to today.
 */
export function isDeadlinePassed(drive) {
  if (!drive) return false;
  if (drive.driveStatus === 'Closed') return true;
  if (!drive.deadline) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(`${drive.deadline}T23:59:59`);
  return deadlineDate < today;
}

/**
 * Checks whether the student profile has all mandatory fields required for eligibility evaluation.
 */
export function getMissingProfileFields(profile) {
  if (!profile) {
    return ['Full profile'];
  }

  const missing = [];
  if (!profile.fullName?.trim()) missing.push('Full name');
  if (!profile.department?.trim()) missing.push('Department');
  if (profile.cgpa === '' || profile.cgpa === null || profile.cgpa === undefined || Number.isNaN(Number(profile.cgpa))) {
    missing.push('Current CGPA');
  }
  if (profile.tenthPercentage === '' || profile.tenthPercentage === null || profile.tenthPercentage === undefined || Number.isNaN(Number(profile.tenthPercentage))) {
    missing.push('10th percentage');
  }
  if (profile.twelfthPercentage === '' || profile.twelfthPercentage === null || profile.twelfthPercentage === undefined || Number.isNaN(Number(profile.twelfthPercentage))) {
    missing.push('12th percentage');
  }
  if (profile.activeBacklogs === '' || profile.activeBacklogs === null || profile.activeBacklogs === undefined || Number.isNaN(Number(profile.activeBacklogs))) {
    missing.push('Active backlogs');
  }

  return missing;
}

/**
 * Evaluates eligibility of a student profile for a specific company drive.
 * Returns { status, label, reasons, missingFields, matchedSkills, missingSkills }.
 */
export function checkEligibility(profile, drive) {
  if (!drive) {
    return {
      status: ELIGIBILITY_STATUS.NOT_ELIGIBLE,
      label: 'Not Eligible',
      reasons: ['Drive details are unavailable.'],
      missingFields: [],
      matchedSkills: [],
      missingSkills: [],
    };
  }

  const deadlinePassed = isDeadlinePassed(drive);
  const missingFields = getMissingProfileFields(profile);

  // Skill comparison (advisory & used in criteria summary)
  const studentSkillSet = new Set(
    [
      ...(profile?.technicalSkills || []),
      ...(profile?.programmingLanguages || []),
      ...(profile?.frameworks || []),
    ].map((s) => s.trim().toLowerCase())
  );

  const requiredSkills = drive.requiredSkills || [];
  const matchedSkills = requiredSkills.filter((skill) =>
    studentSkillSet.has(skill.trim().toLowerCase())
  );
  const missingSkills = requiredSkills.filter(
    (skill) => !studentSkillSet.has(skill.trim().toLowerCase())
  );

  if (deadlinePassed) {
    return {
      status: ELIGIBILITY_STATUS.DEADLINE_PASSED,
      label: 'Deadline Passed',
      reasons: [`Applications closed on ${drive.deadline}.`],
      missingFields,
      matchedSkills,
      missingSkills,
    };
  }

  if (missingFields.length > 0) {
    return {
      status: ELIGIBILITY_STATUS.PROFILE_INCOMPLETE,
      label: 'Profile Incomplete',
      reasons: [
        `Complete required academic details (${missingFields.join(', ')}) to verify eligibility.`,
      ],
      missingFields,
      matchedSkills,
      missingSkills,
    };
  }

  const reasons = [];
  const cgpa = Number(profile.cgpa);
  const tenth = Number(profile.tenthPercentage);
  const twelfth = Number(profile.twelfthPercentage);
  const activeBacklogs = Number(profile.activeBacklogs);

  if (cgpa < drive.minCGPA) {
    reasons.push(
      `Your current CGPA (${cgpa.toFixed(2)}) is below the required minimum of ${drive.minCGPA.toFixed(2)}.`
    );
  }

  if (
    Array.isArray(drive.eligibleDepartments) &&
    drive.eligibleDepartments.length > 0 &&
    !drive.eligibleDepartments.includes(profile.department)
  ) {
    reasons.push(
      `Your department (${profile.department}) is not included in the eligible branches for this drive.`
    );
  }

  if (activeBacklogs > drive.maxBacklogs) {
    reasons.push(
      `Active backlogs (${activeBacklogs}) exceed the permitted limit of ${drive.maxBacklogs}.`
    );
  }

  if (tenth < drive.minTenth) {
    reasons.push(
      `10th percentage (${tenth}%) is below the required minimum of ${drive.minTenth}%.`
    );
  }

  if (twelfth < drive.minTwelfth) {
    reasons.push(
      `12th percentage (${twelfth}%) is below the required minimum of ${drive.minTwelfth}%.`
    );
  }

  if (reasons.length > 0) {
    return {
      status: ELIGIBILITY_STATUS.NOT_ELIGIBLE,
      label: 'Not Eligible',
      reasons,
      missingFields: [],
      matchedSkills,
      missingSkills,
    };
  }

  return {
    status: ELIGIBILITY_STATUS.ELIGIBLE,
    label: 'Eligible',
    reasons: ['You meet all academic, department, and backlog requirements for this drive.'],
    missingFields: [],
    matchedSkills,
    missingSkills,
  };
}

/**
 * Calculates profile completion percentage (0-100) and lists pending items.
 */
export function calculateProfileCompletion(profile) {
  if (!profile) return { percentage: 0, completedCount: 0, totalCount: 10, pendingItems: ['Complete profile'] };

  const checks = [
    { label: 'Full Name', done: Boolean(profile.fullName?.trim()) },
    { label: 'Email & Phone', done: Boolean(profile.email?.trim() && profile.phone?.trim()) },
    { label: 'Student ID & Department', done: Boolean(profile.studentId?.trim() && profile.department?.trim()) },
    { label: '10th & 12th Percentages', done: profile.tenthPercentage !== '' && profile.twelfthPercentage !== '' },
    { label: 'Current CGPA', done: profile.cgpa !== '' && !Number.isNaN(Number(profile.cgpa)) },
    { label: 'Backlog Status', done: profile.activeBacklogs !== '' && profile.previousBacklogs !== '' },
    { label: 'Technical Skills', done: (profile.technicalSkills?.length || 0) > 0 },
    { label: 'Programming Languages', done: (profile.programmingLanguages?.length || 0) > 0 },
    { label: 'Projects or Internships', done: (profile.projects?.length || 0) > 0 || (profile.internships?.length || 0) > 0 },
    { label: 'Resume PDF', done: Boolean(profile.resume?.fileName) },
  ];

  const completedCount = checks.filter((c) => c.done).length;
  const percentage = Math.round((completedCount / checks.length) * 100);
  const pendingItems = checks.filter((c) => !c.done).map((c) => c.label);

  return {
    percentage,
    completedCount,
    totalCount: checks.length,
    pendingItems,
  };
}
