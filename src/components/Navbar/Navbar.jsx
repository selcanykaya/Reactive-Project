import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import NavMenu from './NavMenu';
import JoinButton from './JoinButton';
import Hamburger from './Hamburger';

const Navbar = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Close mobile menu when clicking on a link
  const handleMenuClick = () => {
    setMobileMenuOpen(false);
  };

  // Active section detection on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;

      sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    handleMenuClick();
  };

  return (
    <nav className="navbar" style={{ background: scrolled ? '#355592' : 'transparent' }}>
      <div className="container">
        <div className="nav-content">
          <Logo />
          <NavMenu
            mobileMenuOpen={mobileMenuOpen}
            activeSection={activeSection}
            onNavClick={handleNavClick}
            onMenuClick={handleMenuClick}
          />
          <JoinButton />
          <Hamburger
            isOpen={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
