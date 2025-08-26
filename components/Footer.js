import styles from '../styles/components/Footer.module.scss';

export default function Footer() {
  return (
    <>
      <footer className="bg-white border-top mt-5">
        <div className="container py-3 text-center text-muted">
          © {new Date().getFullYear()} Kolberta Tattoo. Alla rättigheter förbehållna.
        </div>
      </footer>
      <div className={`${styles.footerImage} container-fluid`}>
        <img src="/images/neo-traditional-tattoo-orebro.png" alt="big flower" />
      </div>
    </>
  );
}
