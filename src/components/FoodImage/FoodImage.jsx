import { useState, useCallback, useEffect } from 'react';
import {
  DEFAULT_FOOD_IMAGE,
  categoryPlaceholders,
  resolveFoodImage,
} from '../../data/foodPlaceholders';
import styles from './FoodImage.module.css';

export default function FoodImage({
  src,
  alt = '',
  category,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  ...props
}) {
  const initialSrc = resolveFoodImage(src, category);
  const [currentSrc, setCurrentSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(resolveFoodImage(src, category));
    setLoaded(false);
  }, [src, category]);

  const handleError = useCallback(() => {
    const categoryFallback = category && categoryPlaceholders[category];
    setCurrentSrc((prev) => {
      if (categoryFallback && prev !== categoryFallback) return categoryFallback;
      if (prev !== DEFAULT_FOOD_IMAGE) return DEFAULT_FOOD_IMAGE;
      return prev;
    });
  }, [category]);

  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={`${styles.wrap} ${className} ${loaded ? styles.loaded : ''}`}>
      {!loaded && <div className={styles.shimmer} aria-hidden="true" />}
      <img
        {...props}
        src={currentSrc}
        alt={alt}
        loading={loading}
        className={`${styles.img} ${imgClassName}`}
        onError={handleError}
        onLoad={handleLoad}
        decoding="async"
      />
    </div>
  );
}
