import React from 'react';
import HeroButtons from './HeroButtons';

const HeroContent = () => {
  return (
    <div className="hero-content">
      <span className="hero-badge">POWERFULL</span>
      <h1 className="hero-title">
        GROUP<br />
        <span className="highlight">PRACTICE</span><br />
        WITH TRAINER
      </h1>
      <p className="hero-description">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus odit
        qut iste. Velit porro rerum, unde modi ipsam exercitationem laudantium
        illum. Id, laborum? Totam, dicta nisl. Voluptates, vero id. Perferendis.
      </p>
      <HeroButtons />
    </div>
  );
};

export default HeroContent;
