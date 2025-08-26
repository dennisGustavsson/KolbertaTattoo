import { useState } from 'react';
import styles from '../styles/components/Gallery.module.scss';

const images = [
  'portfolio-tatuerare-orebro-1.jpeg',
  'kurbits-tatuerare-orebro-2.jpg',
  'neotraditional-kobra-tatuerare-orebro-3.jpg',
  'neotraditional-unicorn-tatuerare-orebro-4.jpg',
  'kurbits-tjur-tatuerare-orebro-5.jpg',
  'dala-kurbits-tatuerare-orebro-6.jpg',
  'neo-traditional-hand-tatuerare-orebro-7.jpg',
  'kurbits-tatuerare-orebro-8.jpg',
  'dalarna-octopus-tatuerare-orebro-9.jpg',
  'neotraditional-harmonica-tatuerare-orebro-10.jpg',
  'neo-traditional-sleeve-tatuerare-orebro-11.png',
  'award-winning-tattoo-tatuerare-orebro-12.jpg',
  'hund-portratt-tatuerare-orebro-13.png'
];

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? images : images.slice(0, 3);

  return (
    <section id="gallery" className={styles.gallerySection}>
      <div className="container pt-2">
        <h2 className={`${styles.galleryTitle} text-end`}>Galleri</h2>
        <div className={`${styles.carousel} ${styles.galleryGrid}`}>
          {visible.map((img, i) => (
            <img key={i} className="gallery-item" src={`/images/${img}`} alt={`Tatueringsbild ${i+1}`} />
          ))}
        </div>
        <div className="text-center mt-4">
          <button id="loadMoreBtn" className="btn-theme" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Visa färre bilder' : 'Visa fler bilder'}
          </button>
        </div>
      </div>
    </section>
  );
}
