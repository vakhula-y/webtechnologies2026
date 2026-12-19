import React from 'react';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=600&q=80" 
          alt="Luxury Gems" 
          className="hero__img" 
        />
      </div>
      <div className="hero__content">
        <h1 className="hero__title">Вишукані дорогоцінні камені</h1>
        <p className="hero__description">
          Відкрийте для себе світ природних діамантів, рубінів та смарагдів ідеального огранювання. Знайдіть свій неповторний камінь для унікальних ювелірних шедеврів.
        </p>
      </div>
    </section>
  );
};