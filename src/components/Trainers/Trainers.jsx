import React from 'react';
import TrainersGrid from './TrainersGrid';

const Trainers = () => {
  const trainersData = [
    {
      id: 1,
      name: 'Emma Johnson',
      role: 'Functional Training Coach',
      image: '/images/trainer1.jpg'
    },
    {
      id: 2,
      name: 'Michael Scott',
      role: 'Strength & Conditioning Specialist',
      image: '/images/trainer2.jpg'
    },
    {
      id: 3,
      name: 'Jane Darren',
      role: 'Cardio Trainer',
      image: '/images/trainer3.jpg'
    }
  ];

  return (
    <section className="trainers" id="trainer">
      <div className="container">
        <h2 className="section-title">OUR BEST TRAINERS</h2>
        <p className="section-description">
          Each of our expert trainers is here to motivate and guide you throughout your fitness
          journey. With the right techniques and personalized support, you can reach your goals
          and become the strongest version of yourself.
        </p>

        <TrainersGrid trainers={trainersData} />
      </div>
    </section>
  );
};

export default Trainers;
