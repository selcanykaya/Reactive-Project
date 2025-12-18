import React from 'react';

const BMIInputs = ({ height, weight, onHeightChange, onWeightChange }) => {
  return (
    <div className="bmi-inputs">
      <input
        type="number"
        id="height"
        placeholder="Your Height (cm)"
        className="bmi-input"
        value={height}
        onChange={onHeightChange}
      />
      <span className="input-unit">cm</span>
      <input
        type="number"
        id="weight"
        placeholder="Your Weight (kg)"
        className="bmi-input"
        value={weight}
        onChange={onWeightChange}
      />
      <span className="input-unit">kg</span>
    </div>
  );
};

export default BMIInputs;
