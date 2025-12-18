import React from 'react';
import TrainerCard from './TrainerCard';

const TrainersGrid = ({ trainers }) => {
  return (
    <div className="trainers-grid">
      {trainers.map(trainer => (
        <TrainerCard key={trainer.id} trainer={trainer} />
      ))}
    </div>
  );
};

export default TrainersGrid;
