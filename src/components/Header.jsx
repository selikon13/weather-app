import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo}>
        <img src="/assets/images/logo.svg" alt="Weather Now" width="197" height="40" />
      </a>
      <button type="button" className={styles.unitsButton} aria-haspopup="true" aria-expanded="false">
        <img src="/assets/images/icon-units.svg" alt="" width="16" height="16" />
        Units
        <img src="/assets/images/icon-dropdown.svg" alt="" width="13" height="8" />
      </button>
    </header>
  );
}
