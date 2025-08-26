import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import BookingCTA from '../components/BookingCTA';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Care from '../components/Care';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Kolberta Tattoo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.6/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-4Q6Gf2aSP4eDXB8Miphtr37CMZZQ5oXLH2yaXMJ2w8e2ZtHTl7GptT4jmndRuHDT"
          crossOrigin="anonymous"
        />
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.6/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-j1CDi7MgGQ12Z7Qab0qlWQ/Qqz24Gc6BM0thvEMVjHnfYGF0rmFCozFSxQBxwHKO"
          crossOrigin="anonymous"
        ></script>
      </Head>
      <Header />
      <main className="text-dark">
        <Hero />
        <BookingCTA />
        <Gallery />
        <Contact />
        <Care />
      </main>
      <Footer />
    </>
  );
}
