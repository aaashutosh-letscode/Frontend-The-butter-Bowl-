import { timeline, chefStory, missionVision } from '../../data/about';
import FoodImage from '../../components/FoodImage/FoodImage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './About.module.css';

const RESTAURANT_IMG =
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=85';

export default function About() {
  const timelineRef = useScrollReveal();
  const missionRef = useScrollReveal();

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="section-label">Our Story</span>
          <h1>The Bowl That Melts Hearts</h1>
          <p>
            A journey rooted in North Indian heritage, elevated by modern fine
            dining hospitality.
          </p>
        </div>
      </header>

      <section className="section">
        <div className={`container ${styles.intro}`}>
          <div className={styles.introImage}>
            <FoodImage src={RESTAURANT_IMG} alt="The Butter Bowl dining room" />
          </div>
          <div>
            <h2>Where tradition meets elegance</h2>
            <p>
              The Butter Bowl was born from a simple belief — that the soul of
              North India lives in its kitchens. We created a space where
              families gather, celebrations unfold, and every guest is welcomed
              like family.
            </p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Our Journey</h2>
          <ol ref={timelineRef} className={`${styles.timeline} reveal-on-scroll`}>
            {timeline.map((item) => (
              <li key={item.year} className={styles.timelineItem}>
                <span className={styles.year}>{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.chef}`}>
          <div className={styles.chefImage}>
            <FoodImage src={chefStory.image} alt={chefStory.name} />
          </div>
          <div>
            <span className="section-label">Chef's Story</span>
            <h2>{chefStory.name}</h2>
            <p className={styles.chefTitle}>{chefStory.title}</p>
            <p className={styles.chefBio}>{chefStory.bio}</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.missionSection}`}>
        <div ref={missionRef} className={`container ${styles.missionGrid} reveal-on-scroll`}>
          <article className={styles.missionCard}>
            <span className="section-label">Mission</span>
            <p>{missionVision.mission}</p>
          </article>
          <article className={styles.missionCard}>
            <span className="section-label">Vision</span>
            <p>{missionVision.vision}</p>
          </article>
        </div>
      </section>
    </>
  );
}
