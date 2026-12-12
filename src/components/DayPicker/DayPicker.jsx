import { useMenu } from '../../hooks/useMenu.js';
import { formatWeekday } from '../../utils/format.js';
import dropdown from '../../styles/dropdown.module.css';
import styles from './DayPicker.module.css';

export default function DayPicker({ days, selectedDate, onSelect }) {
  const { isOpen, close, rootRef, buttonProps, menuProps } = useMenu();

  function choose(date) {
    onSelect(date);
    close(true);
  }

  if (!days) {
    return (
      <button type="button" className={styles.button} disabled aria-label="Day">
        –
        <img src="/assets/images/icon-dropdown.svg" alt="" width="13" height="8" />
      </button>
    );
  }

  return (
    <div className={dropdown.root} ref={rootRef}>
      <button type="button" className={styles.button} {...buttonProps}>
        <span className="visually-hidden">Show hourly forecast for </span>
        {formatWeekday(selectedDate, 'long')}
        <img src="/assets/images/icon-dropdown.svg" alt="" width="13" height="8" className={styles.chevron} />
      </button>

      {isOpen && (
        <div className={dropdown.menu} aria-label="Day" {...menuProps}>
          {days.map((day) => (
            <button
              key={day.date}
              type="button"
              role="menuitemradio"
              aria-checked={day.date === selectedDate}
              className={dropdown.item}
              onClick={() => choose(day.date)}
            >
              {formatWeekday(day.date, 'long')}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
