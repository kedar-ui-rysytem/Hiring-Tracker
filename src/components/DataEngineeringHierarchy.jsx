import React, { useState, useEffect } from 'react';
import '../styles/DataEngineeringHierarchy.css';

export default function DataEngineeringHierarchy({ employees }) {
  const baseUrl = import.meta.env.BASE_URL;
  const [hierarchy, setHierarchy] = useState({});
  const [selectedLevel, setSelectedLevel] = useState(null);

  useEffect(() => {
    // Load hierarchy mapping
    fetch(`${baseUrl}hierarchy_mapping.json`)
      .then((res) => res.json())
      .then((data) => {
        const levels = data.data_engineering_hierarchy.levels;
        
        // Group employees by level based on experience
        const grouped = {};
        levels.forEach((level) => {
          grouped[level.level] = {
            ...level,
            employees: [],
          };
        });

        // Categorize employees
        employees
          .filter((emp) => emp.role_category === 'Data Engineering')
          .forEach((emp) => {
            const exp = parseInt(String(emp.experience_years).replace('+', ''));
            
            let levelNum;
            if (exp >= 12) {
              levelNum = emp.designation === 'Technical Project Manager' ? 5 : 4;
            } else if (exp >= 11) {
              levelNum = 4;
            } else if (exp >= 8) {
              levelNum = 3;
            } else if (exp >= 4) {
              levelNum = 2;
            } else {
              levelNum = 1;
            }

            if (grouped[levelNum]) {
              grouped[levelNum].employees.push(emp);
            }
          });

        setHierarchy(grouped);
      });
  }, [baseUrl, employees]);

  const getLevelColor = (level) => {
    const colors = {
      1: '#3498db', // Blue
      2: '#2ecc71', // Green
      3: '#f39c12', // Orange
      4: '#e74c3c', // Red
      5: '#9b59b6', // Purple
    };
    return colors[level] || '#95a5a6';
  };

  return (
    <div className="hierarchy-container">
      <div className="hierarchy-header">
        <h2>Data Engineering Career Hierarchy</h2>
        <p className="hierarchy-subtitle">Experience-based progression and team structure</p>
      </div>

      <div className="hierarchy-grid">
        {Object.values(hierarchy)
          .sort((a, b) => a.level - b.level)
          .map((level) => (
            <div
              key={level.level}
              className={`hierarchy-level ${selectedLevel === level.level ? 'selected' : ''}`}
              style={{ borderLeftColor: getLevelColor(level.level) }}
              onClick={() => setSelectedLevel(selectedLevel === level.level ? null : level.level)}
            >
              <div className="level-header" style={{ backgroundColor: getLevelColor(level.level) }}>
                <h3>Level {level.level}</h3>
                <div className="level-title">{level.title}</div>
                <div className="experience-range">{level.experience_range}</div>
              </div>

              <div className="level-info">
                <p className="level-description">{level.description}</p>
                <div className="level-stats">
                  <span className="stat">
                    <strong>{level.employees.length}</strong> Employees
                  </span>
                  <span className="stat">
                    <strong>{level.designations.length}</strong> Designations
                  </span>
                </div>
              </div>

              {selectedLevel === level.level && (
                <div className="level-details">
                  <div className="designations">
                    <h4>Designations</h4>
                    <ul>
                      {level.designations.map((des, idx) => (
                        <li key={idx}>{des}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="employees-list">
                    <h4>Team Members ({level.employees.length})</h4>
                    {level.employees.length > 0 ? (
                      <ul className="employees">
                        {level.employees.map((emp) => (
                          <li key={emp.emp_id}>
                            <div className="emp-name">{emp.name}</div>
                            <div className="emp-info">
                              <span className="emp-id">ID: {emp.emp_id}</span>
                              <span className="emp-exp">{emp.experience_years} years</span>
                            </div>
                            <div className="emp-designation">{emp.designation}</div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="no-employees">No employees at this level yet</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>

      <div className="hierarchy-footer">
        <div className="footer-info">
          <p>
            <strong>Total Data Engineers:</strong> {Object.values(hierarchy).reduce((sum, level) => sum + level.employees.length, 0)}
          </p>
          <p className="footer-note">Click on a level to see detailed information about team members and designations</p>
        </div>
      </div>
    </div>
  );
}
