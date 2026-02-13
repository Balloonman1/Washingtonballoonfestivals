import Link from 'next/link';
import sql from '@/lib/db';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { formatDate } from '@/utils/dates';
import type { Glow } from '@/types';
import styles from './page.module.css';

export const metadata = {
  title: 'Balloon Glows in Washington | Seattle Ballooning',
  description: 'Schedule of balloon glows and evening tether events across Washington State.',
};

async function getGlows() {
  const glows = await sql<Glow[]>`
    SELECT * FROM glows 
    WHERE active = true 
    ORDER BY glow_date ASC
  `;
  return glows;
}

export default async function GlowsPage() {
  const glows = await getGlows();
  const today = new Date();
  
  const upcoming = glows.filter(g => new Date(g.glow_date) >= today);
  const past = glows.filter(g => new Date(g.glow_date) < today);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1>Balloon Glows</h1>
            <p className={styles.subtitle}>
              Evening tether events where balloons light up like giant lanterns
            </p>
          </div>

          {upcoming.length > 0 && (
            <section className={styles.section}>
              <h2>Upcoming Glows</h2>
              <div className={styles.glowsGrid}>
                {upcoming.map((glow) => (
                  <Link 
                    key={glow.id} 
                    href={`/glows/${glow.slug}`}
                    className={styles.glowCard}
                  >
                    <div className={styles.cardHeader}>
                      <h3>{glow.name}</h3>
                      <p className={styles.location}>{glow.city}</p>
                    </div>
                    
                    <div className={styles.cardMeta}>
                      <span className={styles.date}>
                        📅 {formatDate(new Date(glow.glow_date))}
                      </span>
                      {glow.start_time && (
                        <span className={styles.time}>
                          🕐 {glow.start_time}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {past.length > 0 && (
            <section className={styles.section}>
              <h2>Past Glows</h2>
              <div className={styles.pastGlows}>
                {past.map((glow) => (
                  <div key={glow.id} className={styles.pastGlowItem}>
                    <strong>{glow.name}</strong>
                    <span>{glow.city} - {formatDate(new Date(glow.glow_date))}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {glows.length === 0 && (
            <div className={styles.empty}>
              <p>No balloon glows scheduled at this time.</p>
              <p className={styles.emptySubtext}>
                Check back later for updates on upcoming glow events.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export const revalidate = 300; // Revalidate every 5 minutes
