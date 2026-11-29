import { useState } from 'react';
import './Navbar.css';
import logo from '../assets/logo/utthan-logo-horizontal-colour-reverse.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          <img src={logo} alt="Utthan Foundation" className="logo-image" />
        </a>
        
        <button className="menu-toggle" onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen} aria-controls="primary-menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul id="primary-menu" className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a></li>
          <li><a href="#programs" onClick={() => setIsMenuOpen(false)}>Our Programmes</a></li>
          <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
