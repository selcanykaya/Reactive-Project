import React from 'react';
import StatCard from './StatCard';

const StatsGrid = ({ stats, animate }) => {
  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          number={stat.number}
          label={stat.label}
          animate={animate}
        />
      ))}
    </div>
  );
};

export default StatsGrid;
