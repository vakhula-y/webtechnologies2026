import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Select } from '../components/common/Select';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Loader } from '../components/common/Loader';
import { getGemById } from '../api/gemsApi';
import { addToCart } from '../redux/actions';
import './ItemPage.css';

export const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [gem, setGem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCut, setSelectedCut] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let isMounted = true;

    const fetchGem = async () => {
      setIsLoading(true);
      try {
        const data = await getGemById(id);
        if (isMounted) {
          setGem(data);
          setSelectedCut(data.cut || 'Класичний');
        }
      } catch (err) {
        if (isMounted) {
          setGem(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchGem();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="item-page">
        <Loader />
      </div>
    );
  }

  if (!gem) {
    return (
      <div className="item-page-not-found">
        <h2>Камінь не знайдено</h2>
        <PrimaryButton onClick={() => navigate('/catalog')}>
          Повернутися до каталогу
        </PrimaryButton>
      </div>
    );
  }

  const cutOptions = [
    { value: gem.cut || 'Класичний', label: gem.cut || 'Класичний' },
    { value: 'Класичний', label: 'Класичний кабошон' },
    { value: 'Принцеса', label: 'Принцеса (Princess)' },
  ];

  const quantityOptions = [
    { value: 1, label: '1 шт.' },
    { value: 2, label: '2 шт.' },
    { value: 3, label: '3 шт.' },
  ];

  const handleAddToCart = () => {
    const cutValue = selectedCut || gem.cut || 'Класичний';
    dispatch(
      addToCart({
        id: gem.id,
        cartItemKey: `${gem.id}__${cutValue}`,
        title: gem.title,
        price: Number(gem.price || 0),
        carats: gem.carats,
        imageUrl: gem.imageUrl,
        cut: cutValue,
        quantity: Number(quantity) || 1,
      })
    );
  };

  return (
    <div className="item-page">
      <div className="item-card-details">
        <div className="item-image-col">
          <img src={gem.imageUrl} alt={gem.title} className="item-main-img" />
        </div>

        <div className="item-info-col">
          <h1 className="item-title">{gem.title}</h1>
          <p className="item-full-description">{gem.fullDescription || gem.description}</p>

          <div className="item-specs">
            {gem.origin && (
              <p>
                <strong>Походження:</strong> {gem.origin}
              </p>
            )}
            <p>
              <strong>Вага:</strong> {gem.carats} ct
            </p>
          </div>

          <div className="item-controls">
            <Select
              label="Огранювання:"
              options={cutOptions}
              value={selectedCut}
              onChange={(e) => setSelectedCut(e.target.value)}
            />
            <Select
              label="Кількість:"
              options={quantityOptions}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>

          <div className="item-footer-actions">
            <div className="item-price-tag">
              Ціна: <span>${Number(gem.price || 0) * quantity}</span>
            </div>
            <div className="item-btns-group">
              <button
                type="button"
                className="btn-back"
                onClick={() => navigate('/catalog')}
              >
                Go back
              </button>
              <PrimaryButton onClick={handleAddToCart}>
                Add to cart
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};