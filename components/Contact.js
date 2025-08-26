import { useState } from 'react';
import styles from '../styles/components/Contact.module.scss';
import ContactModal from './ContactModal';

export default function Contact() {
  const [open, setOpen] = useState(false);
  return (
    <section id="contact" className={`${styles.contactSection} py-lg-5 px-lg-3`}>
      <div className="container text-center">
        <h2 className={`mb-3 ${styles.contactTitle}`}>Kontakt</h2>
        <div className={`${styles.contactBox} border-rad-theme-2`}>
          <p className="mb-3 mt-3">
            Vill du boka en tid eller har frågor? Skicka ett mejl till mig:
          </p>
          <button className={`${styles.emailLink}`} onClick={() => setOpen(true)}>
            Mejla mig
          </button>
          <div className={styles.socialmedia}>
            <a className="instagram" href="https://www.instagram.com/kolbertatattoo/">Instagram</a>
          </div>
        </div>
      </div>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </section>
  );
}
