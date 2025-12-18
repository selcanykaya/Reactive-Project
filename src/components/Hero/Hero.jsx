import React, { useState, useEffect } from 'react';
import HeroContent from './HeroContent';
import HeroArrows from './HeroArrows';

const Hero = () => {
  const heroImages = [
    '/images/hero-man.jpg',
    '/images/group.webp',
    '/images/solo.jpg'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleNext = () => {
    setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex(prev => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
    >
      <div className="hero-overlay"></div>
      <div className="container">
        <HeroContent />
      </div>
      <HeroArrows onPrev={handlePrev} onNext={handleNext} />
    </section>
  );
};

export default Hero;
