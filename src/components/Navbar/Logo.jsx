import React from 'react';

const Logo = () => {
  const handleClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="logo">
      <a href="#home" onClick={handleClick} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <img src="/images/logo.png" alt="POWERFULL Logo" />
      </a>
    </div>
  );
};

export default Logo;
