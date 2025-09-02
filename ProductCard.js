import React, { useState } from 'react';
import './ProductCard.css'; 

function ProductCard({ name, price, image }) {
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    setQuantity(quantity + 1);
  };

  const handleRemoveFromCart = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h3 className="product-name">{name}</h3>
      <p className="product-price">Цена: {price} руб.</p>
      <div className="quantity-container">
        <button className="remove-from-cart-button" onClick={handleRemoveFromCart} disabled={quantity === 0}>
          Убрать из корзины
        </button>
        <button className="add-to-cart-button" onClick={handleAddToCart}>
          Добавить в корзину
        </button>
        {quantity > 0 && <span className="quantity">Количество: {quantity}</span>}
      </div>
    </div>
  );
}

export default ProductCard;