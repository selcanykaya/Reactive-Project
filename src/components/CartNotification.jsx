import React from 'react';

const CartNotification = ({ show }) => {
  return (
    <div className={`cart-notification ${show ? 'show' : ''}`}>
      Sepetinize eklendi!
    </div>
  );
};

export default CartNotification;
