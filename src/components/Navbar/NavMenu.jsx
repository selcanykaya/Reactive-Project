import React from 'react';

const NavMenu = ({ mobileMenuOpen, activeSection, onNavClick }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'classes', label: 'Classes' },
    { id: 'trainer', label: 'Trainer' },
    { id: 'review', label: 'Review' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
      {navItems.map(item => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={activeSection === item.id ? 'active' : ''}
            onClick={(e) => onNavClick(e, `#${item.id}`)}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavMenu;
