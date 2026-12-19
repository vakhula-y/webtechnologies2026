import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/common/PrimaryButton';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from '../redux/actions';
import './CartPage.css';

export const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-page cart-empty">
        <h1>Кошик порожній</h1>
        <p>Додайте дорогоцінні камені з каталогу, щоб переглянути їх у кошику.</p>
        <PrimaryButton onClick={() => navigate('/catalog')}>
          Перейти до каталогу
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="cart-title">Кошик</h1>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.cartItemKey} className="cart-item">
            <img src={item.imageUrl} alt={item.title} className="cart-item-img" />
            <div className="cart-item-info">
              <h3>{item.title}</h3>
              {item.cut && <p>Огранювання: {item.cut}</p>}
              {item.carats && <p>Вага: {item.carats} ct</p>}
              <p className="cart-item-price">Ціна за шт.: ${item.price}</p>
            </div>
            <div className="cart-item-actions">
              <button
                type="button"
                onClick={() => dispatch(decrementQuantity(item.cartItemKey))}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                onClick={() => dispatch(incrementQuantity(item.cartItemKey))}
              >
                +
              </button>
              <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.cartItemKey))}
              >
                Видалити
              </button>
            </div>
            <div className="cart-item-subtotal">
              ${Number(item.price || 0) * Number(item.quantity || 1)}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          Разом: <span>${totalAmount}</span>
        </div>
        <div className="cart-summary-actions">
          <button type="button" onClick={() => dispatch(clearCart())}>
            Очистити кошик
          </button>
          <PrimaryButton onClick={() => navigate('/catalog')}>
            Продовжити покупки
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};