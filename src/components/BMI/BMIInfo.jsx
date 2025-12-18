import React from 'react';
import BMIInputs from './BMIInputs';

const BMIInfo = ({ height, weight, onHeightChange, onWeightChange }) => {
  return (
    <div className="bmi-info">
      <h2 className="bmi-title">BMI Calculator</h2>
      <p className="bmi-text">
        Contrary to popular belief, Lorem ipsum is not simply random text. It has roots in a piece of
        classical Latin literature from 45 BC, making it over 2000 years old.
      </p>
      <p className="bmi-text">
        Contrary to popular belief, Lorem ipsum is not simply random text. It has roots in a piece of
        classical Latin literature from 45 BC, making it over 2000 years old.
      </p>
      <BMIInputs
        height={height}
        weight={weight}
        onHeightChange={onHeightChange}
        onWeightChange={onWeightChange}
      />
    </div>
  );
};

export default BMIInfo;
