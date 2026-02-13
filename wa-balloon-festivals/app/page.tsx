import Link from 'next/link';
import Header from './components/Header';
import Footer from './components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'Washington Balloon Festivals | Seattle Ballooning',
  description: 'Your complete guide to hot air balloon festivals and glows in Washington State. Live flight status, booking, and spectator info.',
};

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className="container">
            <h1 className={styles.heroTitle}>
              Washington Balloon Festivals
            </h1>
            <p className={styles.heroSubtitle}>
              Live status updates, booking, and complete festival information for hot air balloon events across Washington State
            </p>
            <div className={styles.heroActions}>
              <Link href="/festivals" className={styles.primaryButton}>
                View Festivals
              </Link>
              <Link href="/glows" className={styles.secondaryButton}>
                Balloon Glows
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.intro}>
          <div className="container">
            <h2>Experience the Magic of Hot Air Balloons</h2>
            <p className={styles.introText}>
              Washington State hosts several premier balloon festivals throughout the year, 
              from the North Cascades to wine country. This platform provides day-of flight 
              status updates, detailed festival information, and booking for commercial rides 
              with Seattle Ballooning.
            </p>
          </div>
        </section>

        <section className={styles.features}>
          <div className="container">
            <div className={styles.featureGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>📍</div>
                <h3>Festival Information</h3>
                <p>
                  Complete details on Washington's major balloon festivals including dates, 
                  locations, and spectator tips.
                </p>
              </div>
              
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>✈️</div>
                <h3>Live Flight Status</h3>
                <p>
                  Day-of status updates so you know if balloons are flying before you 
                  head to the festival field.
                </p>
              </div>
              
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>🎟️</div>
                <h3>Online Booking</h3>
                <p>
                  Book your hot air balloon ride with Seattle Ballooning directly 
                  through embedded booking widgets.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className="container">
            <h2>Ready to Experience Washington's Balloon Festivals?</h2>
            <Link href="/festivals" className={styles.ctaButton}>
              Explore Festivals
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
