import React from 'react';

const CartButton = ({ onClick }) => {
  return (
    <button className="cart-btn" onClick={onClick}>
      <span className="cart-icon">🛒</span> Add To Cart
    </button>
  );
};

export default CartButton;
