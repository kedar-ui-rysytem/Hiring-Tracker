import '../styles/EmployeeCard.css';

export default function EmployeeCard({ employee, resume, hasResume, onViewResume }) {
  const certifications = Array.isArray(resume?.certifications)
    ? resume.certifications.filter(cert => String(cert).trim().length > 0)
    : [];
  const experience = (resume?.resume_experience || '').trim() || `${employee.experience_years} years`;
  const experienceSummary = `${employee.designation} with ${experience} in ${employee.role_category}, focused on ${employee.primary_skills}${employee.assigned_project ? ` and currently aligned to ${employee.assigned_project}` : ''}.`;

  const initials = employee.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="employee-card">
      <div className="employee-header">
        <div className="employee-avatar">{initials}</div>
        <div className="employee-header-info">
          <h3 className="employee-name">{employee.name}</h3>
          <p className="employee-designation">{employee.designation}</p>
        </div>
      </div>

      <div className="employee-body">
        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-id-badge"></i> ID:
          </span>
          <span className="detail-value">{employee.emp_id}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-clock"></i> Experience:
          </span>
          <span className="detail-value">{employee.experience_years} years</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-tools"></i> Skills:
          </span>
          <span className="detail-value">{employee.primary_skills}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-user-check"></i> Profile Snapshot:
          </span>
          <div className="detail-value profile-snapshot">
            <p><strong>Certifications:</strong> {certifications.length > 0 ? certifications.join(', ') : 'Not provided in resume'}</p>
            <p><strong>Experience:</strong> {experience}</p>
            {certifications.length === 0 && (
              <p><strong>Summary:</strong> {experienceSummary}</p>
            )}
          </div>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-phone"></i> Mobile:
          </span>
          <span className="detail-value">{employee.contact_no}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            <i className="fas fa-map-marker-alt"></i> Location:
          </span>
          <span className="detail-value">{employee.location}</span>
        </div>

        {employee.assigned_project && (
          <div className="detail-row">
            <span className="detail-label">
              <i className="fas fa-project-diagram"></i> Project:
            </span>
            <span className="detail-value project-badge">{employee.assigned_project}</span>
          </div>
        )}
      </div>

      <div className="employee-footer">
        <button
          className={`resume-button ${hasResume ? 'has-resume' : 'no-resume'}`}
          onClick={onViewResume}
        >
          <i className={`fas fa-file-${hasResume ? 'pdf' : 'circle-xmark'}`}></i>
          {hasResume ? 'View Resume' : 'Resume N/A'}
        </button>
      </div>
    </div>
  );
}
