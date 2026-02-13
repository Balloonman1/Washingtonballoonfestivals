import Link from 'next/link';
import sql from '@/lib/db';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import StatusBadge from '@/app/components/StatusBadge';
import { isToday } from '@/utils/dates';
import type { Festival, FestivalDay } from '@/types';
import styles from './page.module.css';

export const metadata = {
  title: 'Washington Balloon Festivals | Complete Festival Guide',
  description: 'All hot air balloon festivals in Washington State with live status updates, dates, and booking information.',
};

async function getFestivals() {
  const festivals = await sql<Festival[]>`
    SELECT * FROM festivals 
    WHERE active = true 
    ORDER BY 
      CASE month
        WHEN 'March' THEN 1
        WHEN 'May' THEN 2
        WHEN 'September' THEN 3
        ELSE 4
      END
  `;
  return festivals;
}

async function getTodaysFestival() {
  const today = new Date();
  
  const result = await sql<(FestivalDay & { festival: Festival })[]>`
    SELECT fd.*, 
           jsonb_build_object(
             'id', f.id,
             'slug', f.slug,
             'name', f.name,
             'city', f.city
           ) as festival
    FROM festival_days fd
    JOIN festivals f ON f.id = fd.festival_id
    WHERE fd.day_date = CURRENT_DATE
      AND f.active = true
    LIMIT 1
  `;
  
  return result[0] || null;
}

export default async function FestivalsPage() {
  const festivals = await getFestivals();
  const todaysFestival = await getTodaysFestival();

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1>Washington Balloon Festivals</h1>
            <p className={styles.subtitle}>
              Complete guide to hot air balloon festivals across Washington State
            </p>
          </div>

          {todaysFestival && (
            <div className={styles.todayBanner}>
              <div className={styles.bannerContent}>
                <h2>🎈 Festival Today!</h2>
                <p className={styles.bannerFestival}>
                  {todaysFestival.festival.name} - {todaysFestival.festival.city}
                </p>
                <div className={styles.bannerStatus}>
                  <StatusBadge status={todaysFestival.status} size="lg" />
                </div>
                <Link 
                  href={`/festivals/${todaysFestival.festival.slug}`}
                  className={styles.bannerLink}
                >
                  View Live Updates →
                </Link>
              </div>
            </div>
          )}

          <div className={styles.festivalsGrid}>
            {festivals.map((festival) => (
              <div key={festival.id} className={styles.festivalCard}>
                <div className={styles.cardHeader}>
                  <h2>{festival.name}</h2>
                  <p className={styles.location}>
                    {festival.city}{festival.region && `, ${festival.region}`}
                  </p>
                </div>
                
                <div className={styles.cardMeta}>
                  <span className={styles.timing}>
                    📅 {festival.month}
                    {festival.weekend_description && ` - ${festival.weekend_description}`}
                  </span>
                </div>

                {festival.description && (
                  <p className={styles.description}>
                    {festival.description.slice(0, 150)}
                    {festival.description.length > 150 && '...'}
                  </p>
                )}

                <Link 
                  href={`/festivals/${festival.slug}`}
                  className={styles.viewButton}
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {festivals.length === 0 && (
            <div className={styles.empty}>
              <p>No festivals available at this time.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export const revalidate = 60; // Revalidate every minute
