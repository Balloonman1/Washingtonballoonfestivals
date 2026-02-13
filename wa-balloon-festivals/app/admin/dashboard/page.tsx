import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import sql from '@/lib/db';
import AdminHeader from '../components/AdminHeader';
import styles from './page.module.css';

async function getDashboardStats() {
  const [festivals] = await sql`SELECT COUNT(*) as count FROM festivals WHERE active = true`;
  const [glows] = await sql`SELECT COUNT(*) as count FROM glows WHERE active = true`;
  const [todayDays] = await sql`
    SELECT COUNT(*) as count 
    FROM festival_days 
    WHERE day_date = CURRENT_DATE
  `;
  
  return {
    festivalCount: Number(festivals.count),
    glowCount: Number(glows.count),
    todayCount: Number(todayDays.count),
  };
}

export default async function AdminDashboard() {
  const session = await getSession();
  
  if (!session) {
    redirect('/admin/login');
  }

  const stats = await getDashboardStats();

  return (
    <div className={styles.container}>
      <AdminHeader user={session} />
      
      <main className={styles.main}>
        <div className={styles.content}>
          <h1>Admin Dashboard</h1>
          <p className={styles.welcome}>Welcome back, {session.name}!</p>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.festivalCount}</div>
              <div className={styles.statLabel}>Active Festivals</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.glowCount}</div>
              <div className={styles.statLabel}>Scheduled Glows</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.todayCount}</div>
              <div className={styles.statLabel}>Events Today</div>
            </div>
          </div>

          <div className={styles.quickActions}>
            <h2>Quick Actions</h2>
            <div className={styles.actionGrid}>
              <a href="/admin/festivals" className={styles.actionCard}>
                <span className={styles.actionIcon}>🎈</span>
                <span className={styles.actionTitle}>Manage Festivals</span>
                <span className={styles.actionDesc}>Update festival info and status</span>
              </a>

              <a href="/admin/glows" className={styles.actionCard}>
                <span className={styles.actionIcon}>✨</span>
                <span className={styles.actionTitle}>Manage Glows</span>
                <span className={styles.actionDesc}>Add or edit glow events</span>
              </a>

              <a href="/admin/users" className={styles.actionCard}>
                <span className={styles.actionIcon}>👥</span>
                <span className={styles.actionTitle}>Admin Users</span>
                <span className={styles.actionDesc}>Manage admin accounts</span>
              </a>

              <a href="/admin/audit" className={styles.actionCard}>
                <span className={styles.actionIcon}>📋</span>
                <span className={styles.actionTitle}>Audit Log</span>
                <span className={styles.actionDesc}>View change history</span>
              </a>
            </div>
          </div>

          <div className={styles.note}>
            <h3>Getting Started</h3>
            <ol>
              <li>Review and update festival information</li>
              <li>Set status for today's events (if any)</li>
              <li>Add booking embed codes to festivals</li>
              <li>Create glow event entries as scheduled</li>
              <li>Change your password from the default</li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
