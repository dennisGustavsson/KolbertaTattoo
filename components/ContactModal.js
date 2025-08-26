import styles from '../styles/components/Contact.module.scss';

export default function ContactModal({ onClose }) {
  return (
    <div className={styles.modalOverlay} role="dialog" aria-modal="true">
      <div className={`${styles.modalContent} p-4 bg-white rounded shadow-lg position-relative text-start`}>
        <h2 className="mb-3">Innan du kontaktar mig</h2>
        <p className="mb-2">Läs detta innan du mejlar – det hjälper dig få snabbare svar:</p>
        <h5 className="mt-3">📧 Hur du kontaktar mig:</h5>
        <ul className="small mb-3">
          <li>Jag svarar normalt inom 1–7 dagar – skicka igen efter 10 dagar om du inte fått svar.</li>
          <li>Du når mig via e-post.</li>
          <li>Vill du prata i person? Skicka ett meddelande så får du veta när jag är i studion.</li>
        </ul>
        <h5 className="mt-3">📌 Vad du ska skicka med i ditt meddelande:</h5>
        <ul className="small mb-3">
          <li>Motiv</li>
          <li>Placering</li>
          <li>Färg eller gråskala</li>
          <li>Referensbilder</li>
          <li>Om du vill tatuera dig i Örebro eller i aktuell gäststudio</li>
          <li>Vilka dagar som passar dig</li>
          <li>Eventuella frågor</li>
        </ul>
        <a href="mailto:kolbertatattoo@gmail.com" className="btn btn-theme">
          Jag förstår – Mejla nu
        </a>
        <button
          onClick={onClose}
          className="btn btn-outline-dark rounded-pill position-absolute top-0 end-0 m-3"
        >
          ✖
        </button>
      </div>
    </div>
  );
}
