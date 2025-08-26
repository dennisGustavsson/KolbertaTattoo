import { useState } from 'react';
import styles from '../styles/components/Header.module.scss';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <div className={`container py-1 py-lg-2 ${styles.navigationbar}`}>
        <nav className={`${styles.navLinks} ${open ? styles.show : ''}`} id="nav-menu">
          <a href="#about" className="text-decoration-none m-2">Om mig</a>
          <a href="#gallery" className="text-decoration-none m-2">Galleri</a>
          <a href="#care" className="text-decoration-none m-2">Skötselråd</a>
          <a href="#contact" className="text-decoration-none m-2">Kontakt</a>
        </nav>
        <button
          id="menu-toggle"
          className={`${styles.menuToggle} d-md-none`}
          aria-label="Meny"
          onClick={() => setOpen(!open)}
        >
          &#9776;
        </button>
      </div>
    </header>
  );
}
