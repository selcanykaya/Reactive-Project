import React from 'react';

const JoinButton = () => {
  const handleClick = () => {
    // Navigate to signup page or show signup modal
    window.alert('Join Us functionality - Redirect to signup page');
  };

  return (
    <button className="join-btn" onClick={handleClick}>
      JOIN US
    </button>
  );
};

export default JoinButton;
