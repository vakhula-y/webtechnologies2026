import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GemCard } from '../components/GemCard/GemCard';
import { Select } from '../components/common/Select';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Loader } from '../components/common/Loader';
import { getGems } from '../api/gemsApi';
import './Catalog.css';

export const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedType = searchParams.get('type') || 'all';
  const [sortOption, setSortOption] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  const typeOptions = [
    { value: 'all', label: 'Всі камені' },
    { value: 'diamond', label: 'Діаманти' },
    { value: 'ruby', label: 'Рубіни' },
    { value: 'emerald', label: 'Смарагди' },
    { value: 'sapphire', label: 'Сапфіри' },
    { value: 'amethyst', label: 'Аметисти' },
    { value: 'topaz', label: 'Топази' },
  ];

  const sortOptions = [
    { value: 'default', label: 'За замовчуванням' },
    { value: 'cheap', label: 'Від дешевих до дорогих' },
    { value: 'expensive', label: 'Від дорогих до дешевих' },
    { value: 'carats', label: 'За вагою (карати)' },
  ];

  useEffect(() => {
    let isMounted = true;

    const fetchGems = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await getGems({
          type: selectedType,
          sort: sortOption,
          search: searchQuery,
        });
        if (isMounted) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError('Не вдалося завантажити товари з сервера');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchGems();

    return () => {
      isMounted = false;
    };
  }, [selectedType, sortOption, searchQuery]);

  const handleTypeChange = (eOrValue) => {
    const nextType =
      typeof eOrValue === 'string' ? eOrValue : eOrValue?.target?.value ?? 'all';
    const nextParams = new URLSearchParams(searchParams);
    if (nextType === 'all') {
      nextParams.delete('type');
    } else {
      nextParams.set('type', nextType);
    }
    setSearchParams(nextParams);
  };

  const handleSortChange = (eOrValue) => {
    const nextSort =
      typeof eOrValue === 'string' ? eOrValue : eOrValue?.target?.value ?? 'default';
    setSortOption(nextSort);
  };

  return (
    <div className="catalog-page">
      <h1 className="catalog-title">Каталог дорогоцінних каменів</h1>

      <div className="catalog-filters">
        <div className="filters-group">
          <Select
            label="Тип каменю"
            options={typeOptions}
            value={selectedType}
            onChange={handleTypeChange}
          />
          <Select
            label="Сортування"
            options={sortOptions}
            value={sortOption}
            onChange={handleSortChange}
          />
        </div>

        <div className="search-group">
          <input
            type="text"
            placeholder="Пошук каменю..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <PrimaryButton onClick={() => setSearchQuery('')}>
              Очистити
            </PrimaryButton>
          )}
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <div className="catalog-empty">
          <p>{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="catalog-empty">
          <p>За вашим запитом каменів не знайдено</p>
        </div>
      ) : (
        <div className="catalog-grid">
          {items.map((gem) => (
            <GemCard
              key={gem.id}
              id={gem.id}
              title={gem.title}
              description={gem.description}
              carats={gem.carats}
              price={gem.price}
              imageUrl={gem.imageUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
};