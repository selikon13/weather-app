import { getWeatherIcon } from '../utils/weatherIcons.js';
import styles from './HourlyForecast.module.css';

export default function HourlyForecast({ hours, selectedDay }) {
  return (
    <section className={styles.panel} aria-labelledby="hourly-title">
      <div className={styles.header}>
        <h2 id="hourly-title" className={styles.title}>
          Hourly forecast
        </h2>
        <button type="button" className={styles.dayButton} aria-haspopup="true" aria-expanded="false">
          {selectedDay}
          <img src="/assets/images/icon-dropdown.svg" alt="" width="13" height="8" />
        </button>
      </div>
      <ul className={styles.list}>
        {hours.map((hour) => {
          const icon = getWeatherIcon(hour.weatherCode);
          return (
            <li key={hour.time} className={styles.item}>
              <img src={icon.src} alt={icon.label} width="40" height="40" className={styles.icon} />
              <span className={styles.time}>{hour.time}</span>
              <span className={styles.temp}>{hour.temperature}°</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
