const Certifications = () => {
  const certifications = [
    {
      title: 'Software Quality Assurance Training',
      issuer: 'Code Informatics',
      date: 'Oct 2025 – Dec 2025',
      duration: '3 Months',
      skills: [
        'SDLC & STLC',
        'Test Planning', 
        'Test Cases Design',
        'Selenium WebDriver',
        'JIRA & Bug Tracking',
        'Responsive Testing'
      ],
      description: 'Comprehensive training in Software Quality Assurance covering manual and automation testing methodologies.',
      link: '#'
    }
  ];

  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        <h2 className="section-title">Certifications & Training</h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="certification-card">
              <div className="cert-header">
                <div className="cert-badge">
                  <i className="fas fa-certificate"></i>
                </div>
                <div className="cert-title-section">
                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
              
              <div className="cert-details">
                <div className="cert-meta">
                  <div className="meta-item">
                    <i className="fas fa-calendar"></i>
                    <span>{cert.date}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fas fa-clock"></i>
                    <span>{cert.duration}</span>
                  </div>
                </div>
                
                <p className="cert-description">{cert.description}</p>
                
                <div className="cert-skills">
                  <h4>Skills Covered:</h4>
                  <div className="skills-list">
                    {cert.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications