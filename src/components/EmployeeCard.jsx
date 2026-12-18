import '../styles/EmployeeCard.css';

export default function EmployeeCard({ employee, hasResume, onViewResume }) {
  const extractSummaryItems = (keys) => {
    for (const key of keys) {
      const value = employee[key];
      if (!value) continue;

      if (Array.isArray(value)) {
        const cleaned = value
          .map(item => String(item).trim())
          .filter(Boolean);
        if (cleaned.length > 0) return cleaned;
      } else {
        const parts = String(value)
          .split(/[,;|]/)
          .map(part => part.trim())
          .filter(Boolean);
        if (parts.length > 0) return parts;
      }
    }

    return [];
  };

  const certifications = extractSummaryItems([
    'certifications',
    'certification',
    'certificates',
    'certificate'
  ]);
  const projectExposure = extractSummaryItems([
    'past_project_exposure',
    'project_exposure',
    'past_projects',
    'project_history',
    'assigned_project'
  ]);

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
            <p><strong>Certifications:</strong> {certifications.length > 0 ? certifications.join(', ') : 'Not provided'}</p>
            <p><strong>Project Exposure:</strong> {projectExposure.length > 0 ? projectExposure.join(', ') : 'Not provided'}</p>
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
