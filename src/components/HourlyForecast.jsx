import { getWeatherIcon } from '../utils/weatherIcons.js';
import { formatHour } from '../utils/format.js';
import { formatTemperature } from '../utils/units.js';
import DayPicker from './DayPicker.jsx';
import styles from './HourlyForecast.module.css';

export default function HourlyForecast({ hours, days, selectedDate, currentTime, onSelectDate, temperatureUnit }) {
  // For today, start from the current hour; other days show all 24 hours.
  const currentHour = `${currentTime.slice(0, 13)}:00`;
  const visibleHours = hours.filter(
    (hour) => hour.date === selectedDate && (selectedDate !== days[0].date || hour.time >= currentHour),
  );

  return (
    <section className={styles.panel} aria-labelledby="hourly-title">
      <div className={styles.header}>
        <h2 id="hourly-title" className={styles.title}>
          Hourly forecast
        </h2>
        <DayPicker days={days} selectedDate={selectedDate} onSelect={onSelectDate} />
      </div>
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
    </section>
  );
}
