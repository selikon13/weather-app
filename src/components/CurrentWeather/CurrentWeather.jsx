import { getWeatherIcon } from '../../utils/weatherIcons.js';
import { formatTemperature } from '../../utils/units.js';
import styles from './CurrentWeather.module.css';

export default function CurrentWeather({ isLoading, location, date, temperature, weatherCode, temperatureUnit }) {
  if (isLoading) {
    return (
      <section className={`${styles.card} ${styles.loading}`} aria-label="Current weather">
        <p className={styles.loader} role="status">
          <span className={styles.dots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Loading...
        </p>
      </section>
    );
  }

  const icon = getWeatherIcon(weatherCode);

  return (
    <section className={styles.card} aria-label="Current weather">
      <div className={styles.place}>
        <h2 className={styles.location}>{location}</h2>
        <p className={styles.date}>{date}</p>
      </div>
      <div className={styles.reading}>
        <img src={icon.src} alt={icon.label} width="120" height="120" className={styles.icon} />
        <p className={styles.temperature}>{formatTemperature(temperature, temperatureUnit)}</p>
      </div>
    </section>
  );
}
