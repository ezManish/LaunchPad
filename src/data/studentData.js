export const DEPARTMENTS = [
  'Computer Science (CSE)',
  'Information Technology (IT)',
  'Electronics & Communication (ECE)',
  'Electrical Engineering (EEE)',
  'Mechanical Engineering (ME)',
];

export const GRADUATION_YEARS = ['2026', '2027', '2028'];

export const initialStudentProfile = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@university.edu',
  phone: '9876543210',
  studentId: 'CS2023042',
  department: 'Computer Science (CSE)',
  graduationYear: '2027',
  tenthPercentage: '92.4',
  twelfthPercentage: '89.6',
  cgpa: '8.15',
  activeBacklogs: '0',
  previousBacklogs: '1',
  technicalSkills: [
    'Data Structures & Algorithms',
    'System Design',
    'REST APIs',
    'SQL',
    'Git',
  ],
  programmingLanguages: ['JavaScript', 'Python', 'Java', 'C++'],
  frameworks: ['React', 'Node.js', 'Express'],
  certifications: [
    'AWS Certified Cloud Practitioner',
    'Meta Front-End Developer Certificate',
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Campus Event Hub',
      techStack: 'React, Node.js, PostgreSQL',
      description:
        'Centralized event registration and attendance portal serving 1,200+ students across 18 campus clubs.',
    },
    {
      id: 'proj-2',
      title: 'LogPulse Telemetry Viewer',
      techStack: 'JavaScript, Express, WebSockets',
      description:
        'Real-time log aggregation dashboard with regex filtering and anomaly alerts.',
    },
  ],
  internships: [
    {
      id: 'intern-1',
      role: 'Frontend Engineering Intern',
      company: 'FinStack Labs',
      duration: 'May 2026 – Jul 2026',
      summary:
        'Built accessible React data tables and reduced bundle size by 18% through code splitting.',
    },
  ],
  resume: {
    fileName: 'Aarav_Sharma_Resume_2026.pdf',
    fileSize: 284120,
    uploadedAt: '2026-10-18T10:30:00Z',
  },
};

export const defaultPreferences = {
  emailNotifications: true,
  deadlineReminders: true,
  statusUpdates: true,
  compactDensity: false,
  showIneligibleDrives: true,
};
