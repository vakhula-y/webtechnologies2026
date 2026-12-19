import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../common/PrimaryButton';
import './GemCard.css';

export const GemCard = ({ id, title, description, carats, price, imageUrl }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/catalog/${id}`);
  };

  return (
    <div className="gem-card">
      <div className="gem-card__image-container">
        <img src={imageUrl} alt={title} className="gem-card__img" />
      </div>
      <h3 className="gem-card__title">{title}</h3>
      <p className="gem-card__description">{description}</p>
      <div className="gem-card__meta">
        <span className="gem-card__carats">Вага: <strong>{carats} ct</strong></span>
        <span className="gem-card__price">${price}</span>
      </div>
      <div className="gem-card__action">
        <PrimaryButton onClick={handleViewMore} className="gem-card__btn">
          View more
        </PrimaryButton>
      </div>
    </div>
  );
};