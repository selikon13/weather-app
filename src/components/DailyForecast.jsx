import { getWeatherIcon } from '../utils/weatherIcons.js';
import { formatWeekday } from '../utils/format.js';
import { formatTemperature } from '../utils/units.js';
import styles from './DailyForecast.module.css';

export default function DailyForecast({ days, temperatureUnit }) {
  return (
    <section aria-labelledby="daily-title">
      <h2 id="daily-title" className={styles.title}>
        Daily forecast
      </h2>
      <ul className={styles.list}>
        {days.map((day) => {
          const icon = getWeatherIcon(day.weatherCode);
          return (
            <li key={day.date} className={styles.card}>
              <h3 className={styles.day}>{formatWeekday(day.date)}</h3>
              <img src={icon.src} alt={icon.label} width="60" height="60" className={styles.icon} />
              <p className={styles.temps}>
                <span>
                  <span className="visually-hidden">High </span>
                  {formatTemperature(day.max, temperatureUnit)}
                </span>
                <span className={styles.min}>
                  <span className="visually-hidden">Low </span>
                  {formatTemperature(day.min, temperatureUnit)}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
