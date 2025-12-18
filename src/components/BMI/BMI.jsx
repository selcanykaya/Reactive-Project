import React, { useState } from 'react';
import BMIInfo from './BMIInfo';
import BMIImage from './BMIImage';

const BMI = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmiResult, setBmiResult] = useState(null);

  const calculateBMI = () => {
    const heightValue = parseFloat(height);
    const weightValue = parseFloat(weight);

    if (!heightValue || !weightValue || heightValue <= 0 || weightValue <= 0) {
      setBmiResult(null);
      return;
    }

    // Convert height from cm to meters
    const heightInMeters = heightValue / 100;

    // Calculate BMI
    const bmi = weightValue / (heightInMeters * heightInMeters);

    // Determine category and position
    let leftPosition;
    let category;

    if (bmi < 18.5) {
      leftPosition = 16;
      category = 'underweight';
    } else if (bmi < 25) {
      leftPosition = 33;
      category = 'normal';
    } else if (bmi < 30) {
      leftPosition = 50;
      category = 'overweight';
    } else if (bmi < 35) {
      leftPosition = 66;
      category = 'obese';
    } else {
      leftPosition = 82;
      category = 'extremely-obese';
    }

    setBmiResult({ bmi, leftPosition, category });
  };

  return (
    <section className="bmi-calculator">
      <div className="container">
        <div className="bmi-content">
          <BMIInfo
            height={height}
            weight={weight}
            onHeightChange={(e) => {
              setHeight(e.target.value);
              calculateBMI();
            }}
            onWeightChange={(e) => {
              setWeight(e.target.value);
              calculateBMI();
            }}
            onCalculate={calculateBMI}
          />
          <BMIImage bmiResult={bmiResult} />
        </div>
      </div>
    </section>
  );
};

export default BMI;
