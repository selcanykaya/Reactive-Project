import React from 'react';

const TrainerOverlay = ({ name, role }) => {
  return (
    <div className="trainer-overlay">
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
};

export default TrainerOverlay;
