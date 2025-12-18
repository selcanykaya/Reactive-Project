import React from 'react';

const BMIImage = ({ bmiResult }) => {
  return (
    <div className="bmi-image">
      <img src="/images/bmi-index.jpg" alt="BMI Index" />
      <div
        className={`bmi-arrow ${bmiResult ? 'show' : ''} ${bmiResult ? bmiResult.category : ''}`}
        style={{ left: bmiResult ? `${bmiResult.leftPosition}%` : '50%' }}
      ></div>
    </div>
  );
};

export default BMIImage;
