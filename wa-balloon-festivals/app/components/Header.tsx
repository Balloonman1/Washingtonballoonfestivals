import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <h1 className={styles.logoText}>Washington Balloon Festivals</h1>
            <p className={styles.logoTagline}>by Seattle Ballooning</p>
          </Link>
        </div>
        
        <nav className={styles.nav}>
          <Link href="/festivals" className={styles.navLink}>Festivals</Link>
          <Link href="/glows" className={styles.navLink}>Glows</Link>
        </nav>
      </div>
    </header>
  );
}
