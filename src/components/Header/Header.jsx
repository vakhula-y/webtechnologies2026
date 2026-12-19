import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

export const Header = () => {
  const totalCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + Number(item.quantity || 1), 0)
  );

  return (
    <header className="header">
      <div className="header__logo">💎 GemStore</div>
      <nav className="header__nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'header__link active' : 'header__link')}
        >
          Home
        </NavLink>
        <NavLink
          to="/catalog"
          className={({ isActive }) => (isActive ? 'header__link active' : 'header__link')}
        >
          Catalog
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? 'header__link active' : 'header__link')}
        >
          Cart{totalCount > 0 ? ` (${totalCount})` : ''}
        </NavLink>
      </nav>
    </header>
  );
};