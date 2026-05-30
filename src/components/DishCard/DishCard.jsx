import { formatPrice } from '../../data/menu';
import FoodImage from '../FoodImage/FoodImage';
import styles from './DishCard.module.css';

export default function DishCard({ dish, compact = false }) {
  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <div className={styles.imageWrap}>
        <FoodImage
          src={dish.image}
          alt={dish.name}
          category={dish.category}
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{dish.name}</h3>
        <p className={styles.desc}>{dish.description}</p>
        <span className={styles.price}>{formatPrice(dish.price)}</span>
      </div>
    </article>
  );
}
