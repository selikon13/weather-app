import { useState } from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSearch, isSearching }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query);
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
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
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <button type="submit" className={styles.button} disabled={isSearching}>
        Search
      </button>
    </form>
  );
}
