import React from 'react';

const ClassItem = ({ classData }) => {
  return (
    <div className="class-item active">
      <div className="class-info">
        <h3>{classData.title}</h3>
        <p>{classData.description}</p>
        <h3>{classData.scheduleTitle}</h3>
        {classData.schedules.map((schedule, index) => (
          <p key={index} className="schedule">{schedule}</p>
        ))}
      </div>
      <div className="class-image">
        <img src={classData.image} alt={classData.title} />
      </div>
    </div>
  );
};

export default ClassItem;
