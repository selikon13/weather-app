import { formatPrecipitation, formatTemperature, formatWind } from '../utils/units.js';
import styles from './WeatherMetrics.module.css';

export default function WeatherMetrics({ current, units }) {
  const metrics = [
    { label: 'Feels Like', value: formatTemperature(current.feelsLike, units.temperature) },
    { label: 'Humidity', value: `${current.humidity}%` },
    { label: 'Wind', value: formatWind(current.wind, units.wind) },
    { label: 'Precipitation', value: formatPrecipitation(current.precipitation, units.precipitation) },
  ];

  return (
    <dl className={styles.grid}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.card}>
          <dt className={styles.label}>{metric.label}</dt>
          <dd className={styles.value}>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
