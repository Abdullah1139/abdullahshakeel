const Skills = () => {
  const technicalSkills = [
    { name: 'SDLC & STLC', level: 95, category: 'Methodologies' },
    { name: 'Test Planning', level: 90, category: 'Testing' },
    { name: 'Test Cases & Use Cases', level: 92, category: 'Testing' },
    { name: 'Testing Types', level: 88, category: 'Testing' },
    { name: 'W3C Validation', level: 85, category: 'Standards' },
    { name: 'Responsive QA', level: 90, category: 'Testing' },
    { name: 'Firebug', level: 80, category: 'Tools' },
    { name: 'Selenium IDE', level: 85, category: 'Automation' },
    { name: 'Selenium WebDriver', level: 82, category: 'Automation' },
    { name: 'JIRA & Basecamp', level: 88, category: 'Management' },
    { name: 'TFS & Azure DevOps', level: 85, category: 'Management' },
    { name: 'Trello & Redmine', level: 83, category: 'Management' }
  ];

  const skillCategories = [
    { name: 'Methodologies', color: '#4a6cf7' },
    { name: 'Testing', color: '#6b8cff' },
    { name: 'Automation', color: '#8a2be2' },
    { name: 'Management', color: '#ff6b6b' },
    { name: 'Tools', color: '#4ecdc4' },
    { name: 'Standards', color: '#45b7d1' }
  ];

  const getCategoryColor = (category) => {
    const found = skillCategories.find(cat => cat.name === category);
    return found ? found.color : '#4a6cf7';
  };

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        
        {/* Skills Grid */}
        <div className="skills-grid grid grid-3">
          {technicalSkills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-header">
                <h3>{skill.name}</h3>
                <span 
                  className="skill-category"
                  style={{ backgroundColor: getCategoryColor(skill.category) }}
                >
                  {skill.category}
                </span>
              </div>
              
              <div className="skill-info">
                <div className="skill-bar-container">
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ 
                        width: `${skill.level}%`,
                        backgroundColor: getCategoryColor(skill.category)
                      }}
                    ></div>
                  </div>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                
                <div className="skill-level">
                  <div className="level-dots">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <div 
                        key={dot}
                        className={`level-dot ${dot <= Math.ceil(skill.level / 20) ? 'active' : ''}`}
                        style={{ 
                          backgroundColor: dot <= Math.ceil(skill.level / 20) ? 
                            getCategoryColor(skill.category) : 'var(--border-color)'
                        }}
                      ></div>
                    ))}
                  </div>
                  <span className="level-text">
                    {skill.level >= 90 ? 'Expert' : 
                     skill.level >= 80 ? 'Advanced' : 
                     skill.level >= 70 ? 'Intermediate' : 'Beginner'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Categories Legend */}
        <div className="skills-legend">
          <h4>Skills Categories</h4>
          <div className="legend-items">
            {skillCategories.map((category, index) => (
              <div key={index} className="legend-item">
                <span 
                  className="legend-color"
                  style={{ backgroundColor: category.color }}
                ></span>
                <span className="legend-text">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills