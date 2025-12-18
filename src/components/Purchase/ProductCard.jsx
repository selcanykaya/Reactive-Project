import React from 'react';
import ProductImage from './ProductImage';
import CartButton from './CartButton';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <ProductImage image={product.image} name={product.name} />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">
        <span className="old-price">{product.oldPrice}</span> / {product.price}
      </p>
      <CartButton onClick={onAddToCart} />
    </div>
  );
};

export default ProductCard;
