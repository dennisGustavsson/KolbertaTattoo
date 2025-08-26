import styles from '../styles/components/Care.module.scss';

export default function Care() {
  return (
    <section id="care" className={`${styles.careSection} py-lg-5 px-lg-3 mt-5`}>
      <div className="container">
        <h2 className={styles.careTitle}>Skötselråd</h2>
        <div className={`${styles.careBox} border-rad-theme-1`}>
          <p>&#9900; Tvätta händerna noggrant innan du rör vid din tatuering.</p>
          <p>&#9900; Använd en oparfymerad fuktkräm rekommenderad av din tatuerare.</p>
          <p>&#9900; Undvik direkt solljus och bad under läkningsperioden.</p>
          <p>&#9900; Klappa torrt med en ren handduk – gnugga inte.</p>
        </div>
      </div>
    </section>
  );
}
