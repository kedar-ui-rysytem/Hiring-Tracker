import { useEffect, useState } from 'react';
import EmployeeCard from '../components/EmployeeCard';
import ResumeModal from '../components/ResumeModal';
import '../styles/TeamDirectoryPage.css';

export default function TeamDirectoryPage() {
  const baseUrl = import.meta.env.BASE_URL;
  const [employees, setEmployees] = useState([]);
  const [resumeMapping, setResumeMapping] = useState({});
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedRoles, setExpandedRoles] = useState({});
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const empResponse = await fetch(`${baseUrl}employees.json`);
        const empData = await empResponse.json();
        setEmployees(empData);

        const mapResponse = await fetch(`${baseUrl}resume_mapping.json`);
        const mapData = await mapResponse.json();
        setResumeMapping(mapData);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, [baseUrl]);

  useEffect(() => {
    // Check if we need to expand and scroll to a specific section
    const expandSection = sessionStorage.getItem('expandSection');
    if (expandSection) {
      const [role, exp] = expandSection.split('-');
      
      // Expand the role
      setExpandedRoles(prev => ({
        ...prev,
        [role]: true
      }));
      
      // Expand the experience section
      const sectionKey = `${role}-${exp}`;
      setExpandedSections(prev => ({
        ...prev,
        [sectionKey]: true
      }));

      // Scroll to the section after a short delay
      setTimeout(() => {
        const element = document.querySelector(`[data-section-key="${sectionKey}"]`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);

      // Clear the sessionStorage
      sessionStorage.removeItem('expandSection');
    }
  }, [employees]);

  const findResume = (employeeName) => {
    if (!resumeMapping.resumes) return null;

    const normalizeName = (name) =>
      String(name || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const normalizedEmployeeName = normalizeName(employeeName);
    if (!normalizedEmployeeName) return null;

    const employeeTokens = normalizedEmployeeName.split(' ').filter(Boolean);

    // Pass 1: strict normalized equality
    for (const [, resume] of Object.entries(resumeMapping.resumes)) {
      if (!resume.employee_names) continue;

      const hasExactMatch = resume.employee_names.some((name) => {
        return normalizeName(name) === normalizedEmployeeName;
      });

      if (hasExactMatch) {
        return resume;
      }
    }

    // Pass 2: permissive token/substring match for short names like "Naushad"
    for (const [, resume] of Object.entries(resumeMapping.resumes)) {
      if (!resume.employee_names) continue;

      const hasLooseMatch = resume.employee_names.some((name) => {
        const normalizedResumeName = normalizeName(name);
        if (!normalizedResumeName) return false;

        if (
          normalizedResumeName.includes(normalizedEmployeeName) ||
          normalizedEmployeeName.includes(normalizedResumeName)
        ) {
          return true;
        }

        const resumeTokens = normalizedResumeName.split(' ').filter(Boolean);
        return employeeTokens.every((token) => resumeTokens.includes(token));
      });

      if (hasLooseMatch) {
        return resume;
      }
    }

    return null;
  };

  const toggleSection = (sectionKey) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const toggleRole = (roleKey) => {
    setExpandedRoles(prev => ({
      ...prev,
      [roleKey]: !prev[roleKey]
    }));
  };

  const handleViewResume = (employee) => {
    setSelectedEmployee(employee);
    setShowResumeModal(true);
  };

  // Normalize all source ranges into the UI buckets so header and section counts stay aligned
  const normalizeExperienceRange = (range) => {
    const minYearsMatch = String(range).match(/^(\d+)/);
    if (!minYearsMatch) return range;

    const minYears = Number(minYearsMatch[1]);
    if (minYears < 3) return '1-3';
    if (minYears < 5) return '3-5';
    if (minYears < 8) return '5-8';
    if (minYears < 12) return '8-12';
    return '12+';
  };

  // Group employees by role and experience
  const groupedEmployees = {};
  employees.forEach(emp => {
    const role = emp.role_category;
    const exp = normalizeExperienceRange(emp.experience_range);

    if (!groupedEmployees[role]) {
      groupedEmployees[role] = {};
    }
    if (!groupedEmployees[role][exp]) {
      groupedEmployees[role][exp] = [];
    }
    groupedEmployees[role][exp].push(emp);
  });

  const experienceRanges = ['1-3', '3-5', '5-8', '8-12', '12+'];

  return (
    <div className="team-directory-page">
      <div className="directory-header">
        <h1>Team Directory</h1>
        <p>Explore our talented team members and their profiles</p>
      </div>

      <div className="directory-container">
        {Object.entries(groupedEmployees).map(([role, experiences]) => {
          const isRoleExpanded = expandedRoles[role] !== false; // Default to expanded
          const totalMembers = Object.values(experiences).flat().length;

          return (
            <section key={role} className="role-section">
              <div
                className="section-header"
                onClick={() => toggleRole(role)}
              >
                <span className="role-toggle-icon">
                  <i className={`fas fa-chevron-${isRoleExpanded ? 'down' : 'right'}`}></i>
                </span>
                <span className="role-title">
                  <i className="fas fa-folder"></i> {role}
                </span>
                <span className="member-count">
                  {totalMembers} members
                </span>
              </div>

              {isRoleExpanded && (
                <div className="experience-groups">
                  {experienceRanges.map(expRange => {
                    const exps = experiences[expRange] || [];
                    if (exps.length === 0) return null;

                    const sectionKey = `${role}-${expRange}`;
                    const isExpanded = expandedSections[sectionKey] !== false; // Default to expanded

                    return (
                      <div key={sectionKey} className="experience-group" data-section-key={sectionKey}>
                        <div
                          className="subsection-header"
                          onClick={() => toggleSection(sectionKey)}
                        >
                          <span className="toggle-icon">
                            <i className={`fas fa-chevron-${isExpanded ? 'down' : 'right'}`}></i>
                          </span>
                          <span className="experience-label">
                            {expRange} Years Experience
                          </span>
                          <span className="experience-count">{exps.length}</span>
                        </div>

                        {isExpanded && (
                          <div className="employees-grid">
                            {exps.map(employee => {
                              const resume = findResume(employee.name);
                              return (
                                <EmployeeCard
                                  key={employee.emp_id}
                                  employee={employee}
                                  resume={resume}
                                  hasResume={!!resume}
                                  onViewResume={() => handleViewResume(employee)}
                                />
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {showResumeModal && selectedEmployee && (
        <ResumeModal
          employee={selectedEmployee}
          resume={findResume(selectedEmployee.name)}
          onClose={() => {
            setShowResumeModal(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}
