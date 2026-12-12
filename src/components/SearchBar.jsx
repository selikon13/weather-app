import styles from './SearchBar.module.css';

export default function SearchBar() {
  return (
    <form className={styles.form} role="search" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="city-search" className="visually-hidden">
        Search for a place
      </label>
      <div className={styles.field}>
        <img src="/assets/images/icon-search.svg" alt="" width="21" height="21" className={styles.icon} />
        <input
          id="city-search"
          type="search"
          name="city"
          placeholder="Search for a place..."
          autoComplete="off"
          className={styles.input}
        />
      </div>
      <button type="submit" className={styles.button}>
        Search
      </button>
    </form>
  );
}
