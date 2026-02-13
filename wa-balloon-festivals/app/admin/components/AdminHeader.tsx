'use client';

import { useRouter } from 'next/navigation';
import type { SessionUser } from '@/lib/auth';
import styles from './AdminHeader.module.css';

interface AdminHeaderProps {
  user: SessionUser;
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h1 className={styles.logo}>
            <a href="/admin/dashboard">WA Balloon Festivals Admin</a>
          </h1>
        </div>

        <div className={styles.right}>
          <span className={styles.user}>{user.name}</span>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>

      <nav className={styles.nav}>
        <a href="/admin/dashboard" className={styles.navLink}>Dashboard</a>
        <a href="/admin/festivals" className={styles.navLink}>Festivals</a>
        <a href="/admin/glows" className={styles.navLink}>Glows</a>
        <a href="/" className={styles.navLink} target="_blank">View Site ↗</a>
      </nav>
    </header>
  );
}
