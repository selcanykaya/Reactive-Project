import React from 'react';

const HeroButtons = () => {
  const handleSignUp = () => {
    window.alert('Sign Up functionality - Redirect to signup page');
  };

  const handleDetails = (e) => {
    e.preventDefault();
    const target = document.querySelector('#classes');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="hero-buttons">
      <button className="btn btn-primary" onClick={handleSignUp}>
        Sign Up
      </button>
      <button className="btn btn-secondary" onClick={handleDetails}>
        Details
      </button>
    </div>
  );
};

export default HeroButtons;
