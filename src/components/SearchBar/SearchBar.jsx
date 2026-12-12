import { useState } from 'react';
import { useLocationSearch } from '../../hooks/useLocationSearch.js';
import styles from './SearchBar.module.css';

const LIST_ID = 'city-suggestions';
const optionId = (index) => `city-option-${index}`;

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function SearchBar({ onSearch, onSelect, onLocate, isSearching, isLocating }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { results, status } = useLocationSearch(query);

  const showProgress = isOpen && status === 'loading';
  const showResults = isOpen && status === 'done' && results.length > 0;
  const isExpanded = showProgress || showResults;

  function choose(place) {
    onSelect(place);
    setQuery('');
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleChange(event) {
    setQuery(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!showResults) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (showResults && activeIndex >= 0) {
      choose(results[activeIndex]);
      return;
    }
    setIsOpen(false);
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
          type="text"
          name="city"
          placeholder="Search for a place..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isExpanded}
          aria-controls={LIST_ID}
          aria-activedescendant={showResults && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          className={styles.input}
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
        />

        <button
          type="button"
          className={styles.locate}
          onClick={onLocate}
          disabled={isLocating}
          aria-label={isLocating ? 'Finding your location' : 'Use my current location'}
          title="Use my current location"
        >
          {isLocating ? (
            <img src="/assets/images/icon-loading.svg" alt="" width="16" height="16" className={styles.spinner} />
          ) : (
            <LocationIcon />
          )}
        </button>

        {showProgress && (
          <div className={styles.dropdown}>
            <p className={styles.progress} role="status">
              <img src="/assets/images/icon-loading.svg" alt="" width="16" height="16" className={styles.spinner} />
              Search in progress
            </p>
          </div>
        )}

        <ul id={LIST_ID} role="listbox" aria-label="Suggested places" className={styles.dropdown} hidden={!showResults}>
          {showResults &&
            results.map((place, index) => (
              <li
                key={place.id}
                id={optionId(index)}
                role="option"
                aria-selected={index === activeIndex}
                className={styles.option}
                // Keep focus in the input so onBlur doesn't close the list before the click lands.
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(place)}
              >
                {place.name}
                <span className={styles.region}>
                  {[place.region, place.country].filter((part) => part && part !== place.name).join(', ')}
                </span>
              </li>
            ))}
        </ul>
      </div>
      <button type="submit" className={styles.button} disabled={isSearching}>
        Search
      </button>
    </form>
  );
}
