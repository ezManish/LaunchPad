/**
 * Form & File Validation Utilities
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9]{10}$/;
export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateStudentProfile(profile) {
  const errors = {};

  if (!profile.fullName?.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (profile.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!profile.email?.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(profile.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!profile.phone?.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(profile.phone.replace(/\s+/g, ''))) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!profile.studentId?.trim()) {
    errors.studentId = 'Student ID is required.';
  }

  if (!profile.department?.trim()) {
    errors.department = 'Please select your department.';
  }

  if (!profile.graduationYear?.trim()) {
    errors.graduationYear = 'Please select your graduation year.';
  }

  const tenth = Number(profile.tenthPercentage);
  if (profile.tenthPercentage === '' || Number.isNaN(tenth)) {
    errors.tenthPercentage = '10th percentage is required.';
  } else if (tenth < 0 || tenth > 100) {
    errors.tenthPercentage = 'Enter a percentage between 0 and 100.';
  }

  const twelfth = Number(profile.twelfthPercentage);
  if (profile.twelfthPercentage === '' || Number.isNaN(twelfth)) {
    errors.twelfthPercentage = '12th percentage is required.';
  } else if (twelfth < 0 || twelfth > 100) {
    errors.twelfthPercentage = 'Enter a percentage between 0 and 100.';
  }

  const cgpa = Number(profile.cgpa);
  if (profile.cgpa === '' || Number.isNaN(cgpa)) {
    errors.cgpa = 'Current CGPA is required.';
  } else if (cgpa < 0 || cgpa > 10) {
    errors.cgpa = 'CGPA must be between 0.00 and 10.00.';
  }

  const activeBacklogs = Number(profile.activeBacklogs);
  if (profile.activeBacklogs === '' || Number.isNaN(activeBacklogs)) {
    errors.activeBacklogs = 'Active backlogs count is required (enter 0 if none).';
  } else if (activeBacklogs < 0 || !Number.isInteger(activeBacklogs)) {
    errors.activeBacklogs = 'Enter a non-negative whole number.';
  }

  const previousBacklogs = Number(profile.previousBacklogs);
  if (profile.previousBacklogs !== '' && (Number.isNaN(previousBacklogs) || previousBacklogs < 0 || !Number.isInteger(previousBacklogs))) {
    errors.previousBacklogs = 'Enter a non-negative whole number.';
  }

  return errors;
}

export function validateResumeFile(file) {
  if (!file) {
    return 'No file selected.';
  }

  const isPdfType = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    return 'Invalid file type. Only PDF (.pdf) resumes are accepted.';
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return 'File size exceeds the 5 MB limit. Please upload a smaller PDF.';
  }

  if (file.size === 0) {
    return 'The selected PDF file appears to be empty.';
  }

  return null;
}
