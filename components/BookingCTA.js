import styles from '../styles/components/BookingCTA.module.scss';

export default function BookingCTA() {
  return (
    <section id="booking-cta" className={styles.ctaSection}>
      <div className="container pb-2">
        <div className="row mt-md-5 mt-1">
          <div className={`col-lg-6 ${styles.imageBox}`}>
            <img src="/images/Untitled_Artwork-1.png" alt="flower" />
          </div>
          <div className={`col-lg-6 ${styles.ctaBox} mt-0 mt-md-5 mb-md-5 mt-lg-0`}>
            <h2>
              Boka din tid hos Caroline. Konstnärlig precision och unika motiv i varje tatuering.
            </h2>
            <a className="btn-theme mt-3 mb-4" href="#contact">Kontakta Caroline</a>
          </div>
        </div>
      </div>
    </section>
  );
}
