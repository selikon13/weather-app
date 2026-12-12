import UnitsMenu from '../UnitsMenu';
import styles from './Header.module.css';

export default function Header({ units, onUnitsChange }) {
  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo}>
        <img src="/assets/images/logo.svg" alt="Weather Now" width="197" height="40" />
      </a>
      <UnitsMenu units={units} onChange={onUnitsChange} />
    </header>
  );
}
