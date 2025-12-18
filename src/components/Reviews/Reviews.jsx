import React from 'react';
import ReviewCard from './ReviewCard';

const Reviews = () => {
  const reviewsData = [
    {
      id: 1,
      name: 'Diet Expert',
      role: 'CFO',
      image: '/images/client1.jpg',
      text: '"Working with this team has truly transformed my fitness journey. Their guidance helped me build sustainable habits, improve my energy levels, and stay motivated even on the busiest days. It feels great to finally follow a program that actually fits my lifestyle."'
    },
    {
      id: 2,
      name: 'Cardio Trainer',
      role: 'CEO',
      image: '/images/client2.jpg',
      text: '"I\'ve trained in many places before, but nothing compares to the dedication and professionalism here. Every session feels personalized, challenging, and incredibly rewarding. If you\'re looking for real results and long-term support, this is the place."'
    }
  ];

  return (
    <section className="reviews" id="review">
      <div className="container">
        <h2 className="section-title">CLIENT REVIEWS</h2>
        <p className="section-description">
          Every journey is unique, but the results speak for themselves.<br />
          Discover how our personalized training programs have helped clients reach their goals with confidence.
        </p>

        <div className="reviews-grid">
          {reviewsData.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
