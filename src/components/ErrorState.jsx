import styles from './ErrorState.module.css';

export default function ErrorState({ onRetry }) {
  return (
    <section className={styles.error} role="alert">
      <img src="/assets/images/icon-error.svg" alt="" width="42" height="42" className={styles.icon} />
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.text}>
        We couldn’t connect to the server (API error). Please try again in a few moments.
      </p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        <img src="/assets/images/icon-retry.svg" alt="" width="16" height="17" />
        Retry
      </button>
    </section>
  );
}
