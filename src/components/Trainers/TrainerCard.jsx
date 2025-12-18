import React from 'react';
import TrainerOverlay from './TrainerOverlay';

const TrainerCard = ({ trainer }) => {
  return (
    <div className="trainer-card">
      <span className="side-line left"></span>
      <span className="side-line right"></span>
      <div className="trainer-img-wrapper">
        <img src={trainer.image} alt={trainer.name} />
        <TrainerOverlay name={trainer.name} role={trainer.role} />
      </div>
    </div>
  );
};

export default TrainerCard;
