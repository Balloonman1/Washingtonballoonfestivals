import { notFound } from 'next/navigation';
import sql from '@/lib/db';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import StatusBadge from '@/app/components/StatusBadge';
import { formatDate, formatDateTime } from '@/utils/dates';
import type { Festival, FestivalDay } from '@/types';
import styles from './page.module.css';

export async function generateStaticParams() {
  const festivals = await sql<{ slug: string }[]>`
    SELECT slug FROM festivals WHERE active = true
  `;
  return festivals.map((f) => ({ slug: f.slug }));
}

async function getFestival(slug: string) {
  const result = await sql<Festival[]>`
    SELECT * FROM festivals WHERE slug = ${slug} AND active = true
  `;
  return result[0] || null;
}

async function getFestivalDays(festivalId: number) {
  const days = await sql<FestivalDay[]>`
    SELECT * FROM festival_days 
    WHERE festival_id = ${festivalId}
    ORDER BY day_date ASC
  `;
  return days;
}

export default async function FestivalPage({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const festival = await getFestival(params.slug);
  
  if (!festival) {
    notFound();
  }

  const festivalDays = await getFestivalDays(festival.id);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          {/* Header Section */}
          <div className={styles.festivalHeader}>
            <h1>{festival.name}</h1>
            <p className={styles.location}>
              {festival.city}{festival.region && `, ${festival.region}`}
            </p>
          </div>

          {/* Overview Section */}
          <section className={styles.section}>
            <div className={styles.overviewGrid}>
              <div className={styles.infoBox}>
                <h3>📅 When</h3>
                <p>{festival.month}</p>
                {festival.weekend_description && (
                  <p className={styles.meta}>{festival.weekend_description}</p>
                )}
              </div>

              <div className={styles.infoBox}>
                <h3>📍 Where</h3>
                <p>{festival.city}</p>
                {festival.region && (
                  <p className={styles.meta}>{festival.region}</p>
                )}
              </div>

              {festival.sunrise_time && (
                <div className={styles.infoBox}>
                  <h3>🌅 Launch Time</h3>
                  <p>{festival.sunrise_time}</p>
                  <p className={styles.meta}>Sunrise flights only</p>
                </div>
              )}
            </div>

            {festival.description && (
              <div className={styles.description}>
                <p>{festival.description}</p>
              </div>
            )}
          </section>

          {/* Ride Structure Explainer */}
          <section className={styles.section}>
            <div className={styles.explainer}>
              <h2>Understanding Festival Flights</h2>
              
              {festival.sponsor_only_field_flights && (
                <div className={styles.explainerItem}>
                  <strong>Festival field flights are sponsor-only</strong>
                  <p>
                    Balloons launching from the official festival field are reserved 
                    for festival sponsors and their guests.
                  </p>
                </div>
              )}

              {!festival.public_rides_sold_by_festival && (
                <div className={styles.explainerItem}>
                  <strong>Festival does not sell public rides</strong>
                  <p>
                    The festival organization does not sell rides to the general public 
                    from the festival field.
                  </p>
                </div>
              )}

              <div className={styles.explainerItem}>
                <strong>Commercial flights join from nearby</strong>
                <p>
                  Seattle Ballooning operates commercial passenger flights from a separate 
                  nearby launch site. We launch separately and join the festival balloons 
                  in the air. This is what usually confuses people.
                </p>
              </div>
            </div>
          </section>

          {/* Status Table */}
          {festivalDays.length > 0 && (
            <section className={styles.section}>
              <h2>Flight Status</h2>
              <div className={styles.statusTable}>
                {festivalDays.map((day) => (
                  <div key={day.id} className={styles.statusRow}>
                    <div className={styles.dayInfo}>
                      <div className={styles.dayDate}>
                        {formatDate(new Date(day.day_date))}
                      </div>
                      {day.day_name && (
                        <div className={styles.dayName}>{day.day_name}</div>
                      )}
                    </div>

                    <div className={styles.statusInfo}>
                      <StatusBadge status={day.status} />
                      
                      {day.availability_label && (
                        <span className={styles.availability}>
                          {day.availability_label === 'limited' && '⚠️ Limited spots'}
                          {day.availability_label === 'sold-out' && '❌ Sold out'}
                        </span>
                      )}
                    </div>

                    {day.last_updated_at && (
                      <div className={styles.lastUpdated}>
                        Updated: {formatDateTime(new Date(day.last_updated_at))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Booking Section */}
          {festival.booking_embed_code && (
            <section className={styles.section}>
              <h2>Book Your Flight</h2>
              <p className={styles.bookingNote}>
                We launch separately, and that's usually what confuses people.
              </p>
              <div 
                className={styles.bookingEmbed}
                dangerouslySetInnerHTML={{ __html: festival.booking_embed_code }}
              />
            </section>
          )}

          {/* Spectator Tips */}
          {festival.spectator_tips && (
            <section className={styles.section}>
              <h2>Spectator Tips</h2>
              <div className={styles.tips}>
                <p>{festival.spectator_tips}</p>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export const revalidate = 30; // Revalidate every 30 seconds
