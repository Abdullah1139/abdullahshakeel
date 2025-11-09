const Projects = () => {
  const projects = [
    {
      title: 'Code Informatics',
      description: 'A comprehensive informatics platform providing coding solutions and resources.',
      link: 'https://codeinformatics.com/',
      technologies: ['Web Testing', 'Responsive QA', 'Functional Testing'],
      status: 'Live'
    },
    {
      title: 'Gaia Earth Group',
      description: 'Environmental services company website focusing on sustainability and earth conservation.',
      link: 'http://gaiaearthgroup.com/',
      technologies: ['Cross-browser Testing', 'Performance Testing', 'UI/UX Validation'],
      status: 'Live'
    },
    {
      title: 'Food Panda',
      description: 'Food delivery platform ensuring seamless user experience and order processing.',
      link: 'http://foodpanda.pk/',
      technologies: ['E-commerce Testing', 'Payment Gateway', 'Mobile Responsive'],
      status: 'Live'
    },
    {
      title: 'Jimmy Aja',
      description: 'Professional services website with dynamic content and user interactions.',
      link: 'http://jimmyaja.com/',
      technologies: ['Content Validation', 'Form Testing', 'Link Verification'],
      status: 'Live'
    },
    {
      title: 'Mojaz Support System',
      description: 'Support and assistance platform with user management and help desk features.',
      link: 'http://mojaz.org/',
      technologies: ['User Acceptance Testing', 'Security Testing', 'Database Testing'],
      status: 'Live'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid grid grid-2">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-status">{project.status}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-small"
                >
                  Visit Website
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects