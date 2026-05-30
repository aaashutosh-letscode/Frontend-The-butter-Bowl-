import { useState, useMemo } from 'react';
import FilterBar from '../../components/FilterBar/FilterBar';
import DishCard from '../../components/DishCard/DishCard';
import { menuCategories, menuItems } from '../../data/menu';
import styles from './Menu.module.css';

export default function Menu() {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      category === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === category),
    [category]
  );

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="section-label">Culinary Collection</span>
          <h1>Our Menu</h1>
          <p>
            Curated North Indian classics, prepared with premium ingredients and
            timeless technique.
          </p>
        </div>
      </header>

      <section className={`section ${styles.menu}`}>
        <div className="container">
          <FilterBar
            categories={menuCategories}
            active={category}
            onChange={setCategory}
          />
          <div className={styles.grid}>
            {filtered.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
