import React from 'react';

const ClassButtons = ({ activeClass, onClassChange }) => {
  const classes = [
    { id: 'yoga', label: 'Yoga' },
    { id: 'group', label: 'Group Training' },
    { id: 'solo', label: 'Solo Training' },
    { id: 'stretching', label: 'Stretching' }
  ];

  return (
    <div className="class-buttons">
      {classes.map(cls => (
        <button
          key={cls.id}
          className={`class-btn ${activeClass === cls.id ? 'active' : ''}`}
          onClick={() => onClassChange(cls.id)}
          data-class={cls.id}
        >
          {cls.label}
        </button>
      ))}
    </div>
  );
};

export default ClassButtons;
