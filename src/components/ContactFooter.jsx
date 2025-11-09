const ContactFooter = () => {
  const contactInfo = {
    phone: '+92 3149344969',
    email: 'abdullahswati124@gmail.com',
    linkedin: 'https://www.linkedin.com/in/abdullah-shakeel-5956bb25b/'
  };

  return (
    <footer id="contact" className="contact-footer-minimal">
      <div className="container">
        <div className="footer-social">

          {/* LinkedIn */}
          <a 
            href={contactInfo.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link"
            title="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          {/* Email */}
          <a 
            href={`mailto:${contactInfo.email}`} 
            className="social-link"
            title="Email"
          >
            <i className="fas fa-envelope"></i>
          </a>

          {/* Phone */}
          <a 
            href={`tel:${contactInfo.phone}`} 
            className="social-link"
            title="Phone"
          >
            <i className="fas fa-phone"></i>
          </a>
        </div>
        
        <div className="footer-info-minimal">
          <p>{contactInfo.email}</p>
          <p>{contactInfo.phone}</p>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Abdullah Shaeel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default ContactFooter