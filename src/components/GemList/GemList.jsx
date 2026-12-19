import React, { useState, useEffect } from 'react';
import { GemCard } from '../GemCard/GemCard';
import { PrimaryButton } from '../common/PrimaryButton';
import { Loader } from '../common/Loader';
import { getGems } from '../../api/gemsApi';
import './GemList.css';

export const GemList = () => {
  const [gems, setGems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadGems = async () => {
      setIsLoading(true);
      try {
        const data = await getGems();
        if (isMounted) {
          setGems(Array.isArray(data) ? data : data.items || []);
        }
      } catch (err) {
        if (isMounted) {
          setGems([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadGems();

    return () => {
      isMounted = false;
    };
  }, []);

  const initialGems = gems.slice(0, 3);
  const extraGems = gems.slice(3, 6);

  if (isLoading) {
    return (
      <section className="gem-list-section">
        <Loader />
      </section>
    );
  }

  return (
    <section className="gem-list-section">
      <div className="gem-list">
        {initialGems.map((gem) => (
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

      {showMore && (
        <div className="gem-list-extra">
          <div className="gem-list">
            {extraGems.map((gem) => (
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
          <div className="extra-info-banner">
            <h3>Гарантія автентичності кожного мінералу</h3>
            <p>
              Всі наші камені проходять обов’язкову експертну гемологічну сертифікацію та перевірку спектрометром.
            </p>
          </div>
        </div>
      )}

      {gems.length > 3 && (
        <div className="gem-list__action">
          <PrimaryButton onClick={() => setShowMore(!showMore)}>
            {showMore ? 'Show less' : 'View more'}
          </PrimaryButton>
        </div>
      )}
    </section>
  );
};