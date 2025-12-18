import React from 'react';

const HeroArrows = ({ onPrev, onNext }) => {
  return (
    <div className="hero-arrows">
      <button className="arrow-btn arrow-left" onClick={onPrev}>
        &#8249;
      </button>
      <button className="arrow-btn arrow-right" onClick={onNext}>
        &#8250;
      </button>
    </div>
  );
};

export default HeroArrows;
