import React, { useState, useEffect, useRef } from 'react';
import StatsGrid from './StatsGrid';

const Stats = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const statsData = [
    { number: 325, label: 'Course' },
    { number: 405, label: 'Work Out' },
    { number: 305, label: 'Working Hour' },
    { number: 705, label: 'Happy Client' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container">
        <StatsGrid stats={statsData} animate={hasAnimated} />
      </div>
    </section>
  );
};

export default Stats;
