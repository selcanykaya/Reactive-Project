import React from 'react';
import ClassItem from './ClassItem';

const ClassContent = ({ classData }) => {
  return (
    <div className="class-content">
      <ClassItem classData={classData} />
    </div>
  );
};

export default ClassContent;
