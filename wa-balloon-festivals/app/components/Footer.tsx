import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.copyright}>
            © {currentYear} Seattle Ballooning. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            Festival information is provided for educational purposes. 
            Always verify details with official festival organizers.
          </p>
        </div>
      </div>
    </footer>
  );
}
