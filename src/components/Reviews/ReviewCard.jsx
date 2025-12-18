import React from 'react';
import ReviewHeader from './ReviewHeader';
import ReviewContent from './ReviewContent';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-item">
      <ReviewHeader name={review.name} role={review.role} image={review.image} />
      <ReviewContent text={review.text} />
    </div>
  );
};

export default ReviewCard;
