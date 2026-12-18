import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';

export default function HomePage() {
  const baseUrl = import.meta.env.BASE_URL;
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    engineers: 0,
    analysts: 0,
    locations: 0
  });

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const response = await fetch(`${baseUrl}employees.json`);
        const data = await response.json();
        setEmployees(data);

        // Calculate stats
        const stats = {
          total: data.length,
          engineers: data.filter(e => e.role_category === 'Data Engineering').length,
          analysts: data.filter(e => e.role_category === 'Data Analyst').length,
          locations: new Set(data.map(e => e.location)).size
        };
        setStats(stats);
      } catch (error) {
        console.error('Error loading employees:', error);
      }
    };

    loadEmployees();
  }, [baseUrl]);

  const handleExpNavigation = (role, exp) => {
    // Store the target section in sessionStorage for the TeamDirectoryPage to navigate to
    sessionStorage.setItem('expandSection', `${role}-${exp}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-icon">
            <i className="fas fa-users"></i>
          </div>
          <h1>Data Engineering & Analytics Excellence</h1>
          <p className="subtitle">Strategic Data Engineering Team - RSI</p>
          <p className="description">
            Discover our talented team of data professionals driving innovation in data engineering and analytics.
          </p>
          <Link to="/team-directory" className="cta-button">
            <i className="fas fa-arrow-right"></i> Explore Team Directory
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Members</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-cogs"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.engineers}</div>
              <div className="stat-label">Data Engineers</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.analysts}</div>
              <div className="stat-label">Data Analysts</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.locations}</div>
              <div className="stat-label">Locations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Organization Tree Section */}
      <section className="org-tree">
        <h2>Organization Structure</h2>
        <div className="tree-container">
          <div className="tree-root">
            <div className="tree-node root">
              <i className="fas fa-building"></i>
              <span>Data Engineering & Analytics Excellence</span>
            </div>
            
            <div className="tree-branches">
              {/* Data Engineering Branch */}
              <div className="tree-branch">
                <div className="branch-line"></div>
                <div className="tree-node category">
                  <i className="fas fa-cogs"></i>
                  <div>
                    <div>Data Engineering</div>
                    <div className="count">{stats.engineers} Members</div>
                  </div>
                </div>
                <div className="experience-nodes">
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Engineering', '1-3')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>1-3 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Engineering', '3-5')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>3-5 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Engineering', '5-8')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>5-8 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Engineering', '8-12')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>8-12 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Engineering', '12+')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>12+ Years</span>
                  </Link>
                </div>
              </div>

              {/* Data Analyst Branch */}
              <div className="tree-branch">
                <div className="branch-line"></div>
                <div className="tree-node category">
                  <i className="fas fa-chart-bar"></i>
                  <div>
                    <div>Data Analyst</div>
                    <div className="count">{stats.analysts} Members</div>
                  </div>
                </div>
                <div className="experience-nodes">
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Analyst', '1-3')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>1-3 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Analyst', '3-5')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>3-5 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Analyst', '5-8')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>5-8 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Analyst', '8-12')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>8-12 Years</span>
                  </Link>
                  <Link 
                    to="/team-directory" 
                    className="exp-node"
                    onClick={() => handleExpNavigation('Data Analyst', '12+')}
                  >
                    <i className="fas fa-user-tie"></i>
                    <span>12+ Years</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Our Team?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-lightbulb"></i>
            <h3>Innovation-Driven</h3>
            <p>Leveraging cutting-edge technologies and methodologies in data engineering.</p>
          </div>

          <div className="feature-card">
            <i className="fas fa-rocket"></i>
            <h3>Performance-Focused</h3>
            <p>Optimized solutions for high-performance data processing and analytics.</p>
          </div>

          <div className="feature-card">
            <i className="fas fa-handshake"></i>
            <h3>Collaborative</h3>
            <p>Working together to deliver exceptional results for our clients.</p>
          </div>

          <div className="feature-card">
            <i className="fas fa-graduation-cap"></i>
            <h3>Continuously Learning</h3>
            <p>Staying updated with the latest trends and best practices in the industry.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Explore Our Team?</h2>
        <p>View detailed profiles, skills, and contact information of our team members.</p>
        <Link to="/team-directory" className="primary-button">
          Go to Team Directory
        </Link>
      </section>
    </div>
  );
}
