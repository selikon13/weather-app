import { Fragment } from 'react';
import { getWeatherIcon } from '../../utils/weatherIcons.js';
import { formatHour, formatWeekday } from '../../utils/format.js';
import { formatTemperature } from '../../utils/units.js';
import DayPicker from '../DayPicker';
import styles from './HourlyForecast.module.css';

const SKELETON_HOURS = 8;
const UPCOMING_HOURS = 24;

// Today shows the next 24 hours (running into tomorrow); other days show their own 24 hours.
function getVisibleHours(hours, days, selectedDate, currentTime) {
  if (selectedDate === days[0].date) {
    const currentHour = `${currentTime.slice(0, 13)}:00`;
    return hours.filter((hour) => hour.time >= currentHour).slice(0, UPCOMING_HOURS);
  }
  return hours.filter((hour) => hour.date === selectedDate);
}

export default function HourlyForecast({ hours, days, selectedDate, currentTime, onSelectDate, temperatureUnit }) {
  const isLoading = !hours;

  const visibleHours = isLoading ? [] : getVisibleHours(hours, days, selectedDate, currentTime);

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
        // Focusable so keyboard users can scroll the list.
        <ul className={styles.list} tabIndex={0} aria-label="Hourly temperatures">
          {visibleHours.map((hour, index) => {
            const icon = getWeatherIcon(hour.weatherCode);
            const startsNewDay = index > 0 && hour.date !== visibleHours[index - 1].date;
            return (
              <Fragment key={hour.time}>
                {startsNewDay && <li className={styles.dayDivider}>{formatWeekday(hour.date, 'long')}</li>}
                <li className={styles.item}>
                  <img src={icon.src} alt={icon.label} width="40" height="40" className={styles.icon} />
                  <span className={styles.time}>{formatHour(hour.time)}</span>
                  <span className={styles.temp}>{formatTemperature(hour.temperature, temperatureUnit)}</span>
                </li>
              </Fragment>
            );
          })}
        </ul>
      )}
    </section>
  );
}
