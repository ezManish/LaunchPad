import { useState, useRef } from 'react';
import {
  User,
  GraduationCap,
  Code2,
  FileText,
  Upload,
  Trash2,
  Plus,
  X,
  Save,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { useLaunchpad } from '../context/LaunchpadContext';
import { DEPARTMENTS, GRADUATION_YEARS } from '../data/studentData';
import { validateStudentProfile, validateResumeFile } from '../utils/validation';
import { formatFileSize, formatDate } from '../utils/formatting';

const PROFILE_SECTIONS = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'academic', label: 'Academic Records', icon: GraduationCap },
  { id: 'professional', label: 'Skills & Projects', icon: Code2 },
  { id: 'resume', label: 'Resume PDF', icon: FileText },
];

export default function Profile() {
  const { profile, saveProfile, profileCompletion, addToast } = useLaunchpad();

  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState(() => structuredClone(profile));
  const [errors, setErrors] = useState({});
  const [resumeError, setResumeError] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  const [skillInput, setSkillInput] = useState('');
  const [langInput, setLangInput] = useState('');
  const [frameworkInput, setFrameworkInput] = useState('');
  const [certInput, setCertInput] = useState('');

  const fileInputRef = useRef(null);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const addTag = (field, value, resetFn) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    const current = formData[field] || [];
    if (current.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      resetFn('');
      return;
    }
    updateField(field, [...current, trimmed]);
    resetFn('');
  };

  const removeTag = (field, index) => {
    const current = formData[field] || [];
    updateField(
      field,
      current.filter((_, idx) => idx !== index)
    );
  };

  const handleAddProject = () => {
    updateField('projects', [
      ...(formData.projects || []),
      { id: `proj-${Date.now()}`, title: '', techStack: '', description: '' },
    ]);
  };

  const handleProjectChange = (idx, key, value) => {
    const next = (formData.projects || []).map((proj, i) =>
      i === idx ? { ...proj, [key]: value } : proj
    );
    updateField('projects', next);
  };

  const handleRemoveProject = (idx) => {
    updateField(
      'projects',
      (formData.projects || []).filter((_, i) => i !== idx)
    );
  };

  const handleAddInternship = () => {
    updateField('internships', [
      ...(formData.internships || []),
      { id: `intern-${Date.now()}`, role: '', company: '', duration: '', summary: '' },
    ]);
  };

  const handleInternshipChange = (idx, key, value) => {
    const next = (formData.internships || []).map((item, i) =>
      i === idx ? { ...item, [key]: value } : item
    );
    updateField('internships', next);
  };

  const handleRemoveInternship = (idx) => {
    updateField(
      'internships',
      (formData.internships || []).filter((_, i) => i !== idx)
    );
  };

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const validationMsg = validateResumeFile(file);
    if (validationMsg) {
      setResumeError(validationMsg);
      addToast({ type: 'error', title: 'Invalid resume file', message: validationMsg });
      return;
    }

    setResumeError('');
    updateField('resume', {
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
    });
    addToast({
      type: 'info',
      title: 'Resume staged',
      message: `${file.name} selected. Save your profile to persist.`,
    });
  };

  const handleCancel = () => {
    setFormData(structuredClone(profile));
    setErrors({});
    setResumeError('');
    setIsDirty(false);
    addToast({ type: 'info', title: 'Changes discarded', message: 'Reverted to saved profile.' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentProfile(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const personalKeys = ['fullName', 'email', 'phone', 'studentId', 'department', 'graduationYear'];
      setActiveTab(personalKeys.some((k) => validationErrors[k]) ? 'personal' : 'academic');
      addToast({
        type: 'error',
        title: 'Validation failed',
        message: 'Please fix the highlighted fields before saving.',
      });
      return;
    }

    saveProfile(formData);
    setErrors({});
    setIsDirty(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-description">
            Academic records, skills, and resume used by the Eligibility Engine.
          </p>
        </div>

        <div className="demo-pill">
          Completion: <strong className="tabular-nums">{profileCompletion.percentage}%</strong>
        </div>
      </div>

      <div className="profile-layout">
        {/* Left Vertical Section Rail */}
        <aside className="profile-rail" role="tablist" aria-label="Profile sections">
          {PROFILE_SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={`profile-rail-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        {/* Right Form Canvas */}
        <div>
          {activeTab === 'personal' && (
            <section className="card">
              <div className="card-header">
                <h2 className="card-title">Personal Information</h2>
              </div>
              <div className="card-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fullName">
                      Full Name <span className="required-mark">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="studentId">
                      Student ID <span className="required-mark">*</span>
                    </label>
                    <input
                      id="studentId"
                      type="text"
                      className={`form-input ${errors.studentId ? 'has-error' : ''}`}
                      value={formData.studentId}
                      onChange={(e) => updateField('studentId', e.target.value)}
                    />
                    {errors.studentId && <span className="form-error">{errors.studentId}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      University Email <span className="required-mark">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">
                      Phone Number <span className="required-mark">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'has-error' : ''}`}
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="department">
                      Department / Branch <span className="required-mark">*</span>
                    </label>
                    <select
                      id="department"
                      className={`form-select ${errors.department ? 'has-error' : ''}`}
                      value={formData.department}
                      onChange={(e) => updateField('department', e.target.value)}
                    >
                      <option value="">Select department</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    {errors.department && <span className="form-error">{errors.department}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="graduationYear">
                      Graduation Year <span className="required-mark">*</span>
                    </label>
                    <select
                      id="graduationYear"
                      className={`form-select ${errors.graduationYear ? 'has-error' : ''}`}
                      value={formData.graduationYear}
                      onChange={(e) => updateField('graduationYear', e.target.value)}
                    >
                      <option value="">Select year</option>
                      {GRADUATION_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                    {errors.graduationYear && <span className="form-error">{errors.graduationYear}</span>}
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'academic' && (
            <section className="card">
              <div className="card-header">
                <h2 className="card-title">Academic Records</h2>
              </div>
              <div className="card-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="cgpa">
                      Current CGPA (0–10) <span className="required-mark">*</span>
                    </label>
                    <input
                      id="cgpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      className={`form-input ${errors.cgpa ? 'has-error' : ''}`}
                      value={formData.cgpa}
                      onChange={(e) => updateField('cgpa', e.target.value)}
                    />
                    {errors.cgpa ? (
                      <span className="form-error">{errors.cgpa}</span>
                    ) : (
                      <span className="form-helper">Saving recalculates eligibility across all drives.</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="tenthPercentage">
                      10th Percentage (%) <span className="required-mark">*</span>
                    </label>
                    <input
                      id="tenthPercentage"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      className={`form-input ${errors.tenthPercentage ? 'has-error' : ''}`}
                      value={formData.tenthPercentage}
                      onChange={(e) => updateField('tenthPercentage', e.target.value)}
                    />
                    {errors.tenthPercentage && <span className="form-error">{errors.tenthPercentage}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="twelfthPercentage">
                      12th / Diploma (%) <span className="required-mark">*</span>
                    </label>
                    <input
                      id="twelfthPercentage"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      className={`form-input ${errors.twelfthPercentage ? 'has-error' : ''}`}
                      value={formData.twelfthPercentage}
                      onChange={(e) => updateField('twelfthPercentage', e.target.value)}
                    />
                    {errors.twelfthPercentage && <span className="form-error">{errors.twelfthPercentage}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="activeBacklogs">
                      Active Backlogs <span className="required-mark">*</span>
                    </label>
                    <input
                      id="activeBacklogs"
                      type="number"
                      min="0"
                      step="1"
                      className={`form-input ${errors.activeBacklogs ? 'has-error' : ''}`}
                      value={formData.activeBacklogs}
                      onChange={(e) => updateField('activeBacklogs', e.target.value)}
                    />
                    {errors.activeBacklogs && <span className="form-error">{errors.activeBacklogs}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="previousBacklogs">
                      Previous Backlogs
                    </label>
                    <input
                      id="previousBacklogs"
                      type="number"
                      min="0"
                      step="1"
                      className={`form-input ${errors.previousBacklogs ? 'has-error' : ''}`}
                      value={formData.previousBacklogs}
                      onChange={(e) => updateField('previousBacklogs', e.target.value)}
                    />
                    {errors.previousBacklogs && <span className="form-error">{errors.previousBacklogs}</span>}
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'professional' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <section className="card">
                <div className="card-header">
                  <h2 className="card-title">Skills & Certifications</h2>
                </div>
                <div className="card-body">
                  <div className="form-grid">
                    {[
                      { field: 'technicalSkills', label: 'Technical Skills', value: skillInput, setter: setSkillInput },
                      { field: 'programmingLanguages', label: 'Programming Languages', value: langInput, setter: setLangInput },
                      { field: 'frameworks', label: 'Frameworks & Tools', value: frameworkInput, setter: setFrameworkInput },
                      { field: 'certifications', label: 'Certifications', value: certInput, setter: setCertInput },
                    ].map(({ field, label, value, setter }) => (
                      <div className="form-group" key={field}>
                        <label className="form-label" htmlFor={`input-${field}`}>{label}</label>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <input
                            id={`input-${field}`}
                            type="text"
                            className="form-input"
                            placeholder="Type and press Enter"
                            value={value}
                            onChange={(e) => setter(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addTag(field, value, setter);
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => addTag(field, value, setter)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="tag-list" style={{ marginTop: '4px' }}>
                          {(formData[field] || []).map((item, idx) => (
                            <span key={`${field}-${item}`} className="tag">
                              {item}
                              <button
                                type="button"
                                className="tag-remove"
                                onClick={() => removeTag(field, idx)}
                                aria-label={`Remove ${item}`}
                              >
                                <X size={12} />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="card">
                <div className="card-header">
                  <h2 className="card-title">Projects</h2>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddProject}>
                    <Plus size={14} />
                    Add Project
                  </button>
                </div>
                <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {(formData.projects || []).map((proj, idx) => (
                    <div
                      key={proj.id || idx}
                      style={{
                        paddingBottom: idx < formData.projects.length - 1 ? '16px' : 0,
                        borderBottom: idx < formData.projects.length - 1 ? '1px solid var(--color-border)' : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <strong style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                          PROJECT {idx + 1}
                        </strong>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleRemoveProject(idx)}
                          style={{ color: 'var(--color-error)' }}
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                      <div className="form-grid">
                        <div className="form-group">
                          <label className="form-label">Title</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.title}
                            onChange={(e) => handleProjectChange(idx, 'title', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Tech Stack</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.techStack}
                            onChange={(e) => handleProjectChange(idx, 'techStack', e.target.value)}
                          />
                        </div>
                        <div className="form-group full-width">
                          <label className="form-label">Description</label>
                          <textarea
                            rows="2"
                            className="form-textarea"
                            value={proj.description}
                            onChange={(e) => handleProjectChange(idx, 'description', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card">
                <div className="card-header">
                  <h2 className="card-title">Internships</h2>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddInternship}>
                    <Plus size={14} />
                    Add Internship
                  </button>
                </div>
                <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {(formData.internships || []).map((intern, idx) => (
                    <div
                      key={intern.id || idx}
                      style={{
                        paddingBottom: idx < formData.internships.length - 1 ? '16px' : 0,
                        borderBottom: idx < formData.internships.length - 1 ? '1px solid var(--color-border)' : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <strong style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                          INTERNSHIP {idx + 1}
                        </strong>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleRemoveInternship(idx)}
                          style={{ color: 'var(--color-error)' }}
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                      <div className="form-grid">
                        <div className="form-group">
                          <label className="form-label">Role</label>
                          <input
                            type="text"
                            className="form-input"
                            value={intern.role}
                            onChange={(e) => handleInternshipChange(idx, 'role', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Company</label>
                          <input
                            type="text"
                            className="form-input"
                            value={intern.company}
                            onChange={(e) => handleInternshipChange(idx, 'company', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Duration</label>
                          <input
                            type="text"
                            className="form-input"
                            value={intern.duration}
                            onChange={(e) => handleInternshipChange(idx, 'duration', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Summary</label>
                          <input
                            type="text"
                            className="form-input"
                            value={intern.summary}
                            onChange={(e) => handleInternshipChange(idx, 'summary', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'resume' && (
            <section className="card">
              <div className="card-header">
                <h2 className="card-title">Resume (PDF, max 5 MB)</h2>
              </div>
              <div className="card-body">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeUpload}
                  className="sr-only"
                />

                {resumeError && (
                  <div className="alert alert-error" style={{ marginBottom: '14px' }}>
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{resumeError}</span>
                  </div>
                )}

                {formData.resume ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      padding: '16px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <FileText size={20} color="var(--color-accent)" />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                          {formData.resume.fileName}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                          {formatFileSize(formData.resume.fileSize)} • Uploaded {formatDate(formData.resume.uploadedAt)}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload size={14} />
                        Replace
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: 'var(--color-error)' }}
                        onClick={() => {
                          setResumeError('');
                          updateField('resume', null);
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      border: '1.5px dashed var(--color-border-strong)',
                      borderRadius: 'var(--radius-md)',
                      padding: '32px 20px',
                      textAlign: 'center',
                    }}
                  >
                    <p style={{ fontSize: 'var(--text-sm)', marginBottom: '12px' }}>
                      No resume uploaded. Select a PDF file up to 5 MB.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={15} />
                      Upload PDF Resume
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Sticky Unsaved Changes Bar */}
          {isDirty && (
            <div className="sticky-save-bar" role="status">
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                You have unsaved profile changes
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#fff' }}
                  onClick={handleCancel}
                >
                  <RotateCcw size={13} />
                  Discard
                </button>
                <button type="submit" className="btn btn-accent btn-sm">
                  <Save size={13} />
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
