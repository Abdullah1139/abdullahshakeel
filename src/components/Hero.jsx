import { useState, useEffect } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const titles = ['SQA Engineer', 'SQA Analyst', 'Quality Assurance Specialist'];

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % titles.length;
      const fullText = titles[current];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, titles]);

  // Function to handle CV download
  const handleDownloadCV = () => {
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = '/Abdullah-CV.pdf'; // Path to your CV in public folder
    link.download = 'Abdullah_Shaeel_CV.pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-content grid grid-2">
          <div className="hero-text">
            <h1>Hi, I'm <br />Abdullah Shaeel</h1>
            <h2 className="typewriter">
              {text}
              <span className="cursor">|</span>
            </h2>
            <p>
              I ensure software quality through comprehensive testing methodologies 
              and automation frameworks. Passionate about delivering bug-free, 
              user-friendly applications with optimal performance.
            </p>
            <div className="hero-buttons">
              <button onClick={handleDownloadCV} className="btn btn-download">
                <i className="fas fa-download"></i>
                Download CV
              </button>
              <a href="#projects" className="btn btn-outline">View Projects</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src="/images/AbdullahShakeel.jpg" alt="Abdullah Shaeel" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero