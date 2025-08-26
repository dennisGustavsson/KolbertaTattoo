import styles from '../styles/components/Hero.module.scss';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>Kolberta Tattoo</h1>
        <div>
          <span className="line2">Neo-traditionella tatueringar</span><br />
          <span className="line3">Med känsla för färg och form.</span><br />
          <span className="line4">I Örebro</span>
        </div>
      </div>
      <div className={styles.heroImages}>
        <img src="/images/tatuerare-orebro.png" alt="Tatueringsarbete av Caroline" />
        <img src="/images/Component-hero.svg" alt="Tatueringsarbete av Caroline" />
      </div>
    </section>
  );
}
