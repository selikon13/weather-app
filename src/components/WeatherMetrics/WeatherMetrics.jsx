import { formatPrecipitation, formatTemperature, formatWind } from '../../utils/units.js';
import styles from './WeatherMetrics.module.css';

const PLACEHOLDER = '–';

export default function WeatherMetrics({ current, units }) {
  const metrics = [
    { label: 'Feels Like', format: (c) => formatTemperature(c.feelsLike, units.temperature) },
    { label: 'Humidity', format: (c) => `${c.humidity}%` },
    { label: 'Wind', format: (c) => formatWind(c.wind, units.wind) },
    { label: 'Precipitation', format: (c) => formatPrecipitation(c.precipitation, units.precipitation) },
  ];

  return (
    <dl className={styles.grid}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.card}>
          <dt className={styles.label}>{metric.label}</dt>
          <dd className={styles.value}>{current ? metric.format(current) : PLACEHOLDER}</dd>
        </div>
      ))}
    </dl>
  );
}
