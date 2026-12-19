import React from 'react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <p className="footer__title">Gemstone Gallery</p>
        <p className="footer__subtitle">Найкращі дорогоцінні мінерали</p>
      </div>
      <div className="footer__logo">💎</div>
      <div className="footer__socials">
        <span className="social-icon">🔵</span>
        <span className="social-icon">🔵</span>
        <span className="social-icon">🔵</span>
        <span className="social-icon">🔵</span>
      </div>
    </footer>
  );
};