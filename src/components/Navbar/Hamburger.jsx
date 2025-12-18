import React from 'react';

const Hamburger = ({ isOpen, onClick }) => {
  return (
    <div className="hamburger" onClick={onClick}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
};

export default Hamburger;
