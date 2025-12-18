import React from 'react';
import ProductCard from './ProductCard';

const Purchase = ({ onAddToCart }) => {
  const productsData = [
    {
      id: 1,
      name: 'Kettlebell / 5kg',
      oldPrice: '89.99$',
      price: '59.99$',
      image: '/images/purchase1.jpg'
    },
    {
      id: 2,
      name: 'Treadmill',
      oldPrice: '899.99$',
      price: '599.99$',
      image: '/images/purchase2.jpg'
    },
    {
      id: 3,
      name: 'Adjustable Dumbbell',
      oldPrice: '89.99$',
      price: '59.99$',
      image: '/images/purchase3.jpg'
    },
    {
      id: 4,
      name: 'Kettlebell / 3kg',
      oldPrice: '89.99$',
      price: '59.99$',
      image: '/images/purchase4.jpg'
    }
  ];

  return (
    <section className="purchase">
      <div className="container">
        <h2 className="section-title purchase-title">PURCHASE FROM US</h2>
        <p className="section-description">
          Lorem ipsum is not simply random text. It has roots in a piece of classical at<br />
          Hampden-Sydney College.
        </p>
        <div className="purchase-grid">
          {productsData.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Purchase;
