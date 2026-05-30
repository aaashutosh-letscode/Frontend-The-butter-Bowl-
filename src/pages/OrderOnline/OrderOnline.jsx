import { useState, useMemo } from 'react';
import { menuCategories, menuItems, formatPrice } from '../../data/menu';
import { useCart } from '../../context/CartContext';
import Button from '../../components/Button/Button';
import FoodImage from '../../components/FoodImage/FoodImage';
import styles from './OrderOnline.module.css';

const orderCategories = menuCategories.filter((c) => c !== 'All');

export default function OrderOnline() {
  const [category, setCategory] = useState('Main Course');
  const { cartList, total, itemCount, addItem, removeItem, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const filtered = useMemo(
    () => menuItems.filter((item) => item.category === category),
    [category]
  );

  const handleCheckout = () => {
    if (itemCount === 0) return;
    setCheckedOut(true);
    clearCart();
  };

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="section-label">From Our Kitchen</span>
          <h1>Order Online</h1>
          <p>
            Premium North Indian flavours, delivered with the same care as our
            dining room.
          </p>
        </div>
      </header>

      <section className={`section ${styles.order}`}>
        <div className={`container ${styles.layout}`}>
          <aside className={styles.sidebar}>
            <h2 className={styles.sidebarTitle}>Categories</h2>
            <nav aria-label="Order categories">
              {orderCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`${styles.catBtn} ${category === cat ? styles.catActive : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </aside>

          <div className={styles.main}>
            <div className={styles.items}>
              {filtered.map((dish) => {
                const inCart = cartList.find((c) => c.dish.id === dish.id);
                return (
                  <article key={dish.id} className={styles.foodCard}>
                    <FoodImage
                      src={dish.image}
                      alt={dish.name}
                      category={dish.category}
                      className={styles.foodImg}
                    />
                    <div className={styles.foodBody}>
                      <h3>{dish.name}</h3>
                      <p>{dish.description}</p>
                      <div className={styles.foodFooter}>
                        <span>{formatPrice(dish.price)}</span>
                        <div className={styles.qty}>
                          <button
                            type="button"
                            aria-label={`Remove one ${dish.name}`}
                            onClick={() => removeItem(dish.id)}
                            disabled={!inCart}
                          >
                            −
                          </button>
                          <span>{inCart?.qty ?? 0}</span>
                          <button
                            type="button"
                            aria-label={`Add one ${dish.name}`}
                            onClick={() => addItem(dish)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className={styles.cart}>
            <h2 className={styles.cartTitle}>Your Order</h2>
            {checkedOut ? (
              <p className={styles.checkoutMsg}>
                Thank you! Your order has been placed. Our team will confirm shortly.
              </p>
            ) : cartList.length === 0 ? (
              <p className={styles.empty}>Your cart is empty. Add dishes to begin.</p>
            ) : (
              <ul className={styles.cartList}>
                {cartList.map(({ dish, qty }) => (
                  <li key={dish.id}>
                    <span>
                      {dish.name} × {qty}
                    </span>
                    <span>{formatPrice(dish.price * qty)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.cartTotal}>
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <Button
              className={styles.checkoutBtn}
              onClick={handleCheckout}
              disabled={itemCount === 0 || checkedOut}
            >
              Proceed to Checkout
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
