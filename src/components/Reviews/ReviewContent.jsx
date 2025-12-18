import React from 'react';

const ReviewContent = ({ text }) => {
  return (
    <div className="review-wrapper">
      <div className="review-card">
        <p className="review-text">{text}</p>
      </div>
      <div className="review-shadow"></div>
    </div>
  );
};

export default ReviewContent;
