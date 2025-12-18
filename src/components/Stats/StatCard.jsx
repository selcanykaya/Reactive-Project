import React, { useState, useEffect } from 'react';

const StatCard = ({ number, label, animate }) => {
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    if (animate) {
      const duration = 2000; // 2 seconds
      const increment = number / (duration / 16); // 60 FPS
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCurrentNumber(number);
          clearInterval(timer);
        } else {
          setCurrentNumber(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [animate, number]);

  return (
    <div className="stat-card">
      <h3 className="stat-number">{currentNumber}</h3>
      <p className="stat-label">{label}</p>
    </div>
  );
};

export default StatCard;
