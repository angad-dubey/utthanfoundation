import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Utthan Foundation</h3>
            <p>
              Empowering communities through health education, legal advocacy, 
              and sustainable development for a just and equitable society.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Our Programs</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Work</h4>
            <ul>
              <li><a href="#programs">Health Education</a></li>
              <li><a href="#programs">Legal Aid</a></li>
              <li><a href="#programs">Women Empowerment</a></li>
              <li><a href="#programs">Child Welfare</a></li>
              <li><a href="#programs">Rural Development</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} Utthan Foundation. All rights reserved.
            <br />
            Regd. No. BAL/07890/2023-2024 (Societies Registration Act, 1860) &middot; PAN: AACAU8932E
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
