import styles from './WeatherMetrics.module.css';

export default function WeatherMetrics({ current, units }) {
  const metrics = [
    { label: 'Feels Like', value: `${current.feelsLike}°` },
    { label: 'Humidity', value: `${current.humidity}%` },
    { label: 'Wind', value: `${current.wind} ${units.wind}` },
    { label: 'Precipitation', value: `${current.precipitation} ${units.precipitation}` },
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
