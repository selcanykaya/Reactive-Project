import React from 'react';

const ReviewHeader = ({ name, role, image }) => {
  return (
    <div className="review-header">
      <img src={image} alt={name} />
      <div className="review-info">
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
    </div>
  );
};

export default ReviewHeader;
