import Button from '../../Button/Button';
import FoodImage from '../../FoodImage/FoodImage';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import styles from './StoryPreview.module.css';

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85';

export default function StoryPreview() {
  const ref = useScrollReveal();

  return (
    <section className="section" aria-labelledby="story-preview">
      <div className={`container ${styles.grid} reveal-on-scroll`} ref={ref}>
        <div className={`${styles.imageCol} image-reveal`}>
          <FoodImage
            src={STORY_IMAGE}
            alt="The Butter Bowl restaurant interior"
          />
        </div>
        <div className={styles.content}>
          <span className="section-label">Our Heritage</span>
          <h2 id="story-preview" className="section-title">
            A legacy of flavour
          </h2>
          <p className={styles.text}>
            Authentic recipes inspired by generations of North Indian cooking
            traditions. Every spice, every simmer, every serve — crafted to
            honour the kitchens that came before us.
          </p>
          <Button to="/about" variant="secondary">
            Read Full Story
          </Button>
        </div>
      </div>
    </section>
  );
}
