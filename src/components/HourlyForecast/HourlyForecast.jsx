import { getWeatherIcon } from '../../utils/weatherIcons.js';
import { formatHour } from '../../utils/format.js';
import { formatTemperature } from '../../utils/units.js';
import DayPicker from '../DayPicker';
import styles from './HourlyForecast.module.css';

const SKELETON_HOURS = 8;

export default function HourlyForecast({ hours, days, selectedDate, currentTime, onSelectDate, temperatureUnit }) {
  const isLoading = !hours;

  // For today, start from the current hour; other days show all 24 hours.
  const visibleHours = isLoading
    ? []
    : hours.filter(
        (hour) =>
          hour.date === selectedDate &&
          (selectedDate !== days[0].date || hour.time >= `${currentTime.slice(0, 13)}:00`),
      );

  return (
    <section className={styles.panel} aria-labelledby="hourly-title">
      <div className={styles.header}>
        <h2 id="hourly-title" className={styles.title}>
          Hourly forecast
        </h2>
        <DayPicker days={days} selectedDate={selectedDate} onSelect={onSelectDate} />
      </div>
      {isLoading ? (
        <ul className={styles.list} aria-hidden="true">
          {Array.from({ length: SKELETON_HOURS }, (_, i) => (
            <li key={i} className={styles.item} />
          ))}
        </ul>
      ) : (
        <ul className={styles.list}>
          {visibleHours.map((hour) => {
            const icon = getWeatherIcon(hour.weatherCode);
            return (
              <li key={hour.time} className={styles.item}>
                <img src={icon.src} alt={icon.label} width="40" height="40" className={styles.icon} />
                <span className={styles.time}>{formatHour(hour.time)}</span>
                <span className={styles.temp}>{formatTemperature(hour.temperature, temperatureUnit)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
