import { useMenu } from '../../hooks/useMenu.js';
import { IMPERIAL, METRIC, UNIT_OPTIONS, isSystem } from '../../utils/units.js';
import dropdown from '../../styles/dropdown.module.css';
import styles from './UnitsMenu.module.css';

export default function UnitsMenu({ units, onChange }) {
  const { isOpen, rootRef, buttonProps, menuProps } = useMenu();
  const isMetric = isSystem(units, METRIC);

  return (
    <div className={dropdown.root} ref={rootRef}>
      <button type="button" className={styles.button} {...buttonProps}>
        <img src="/assets/images/icon-units.svg" alt="" width="16" height="16" />
        Units
        <img src="/assets/images/icon-dropdown.svg" alt="" width="13" height="8" className={styles.chevron} />
      </button>

      {isOpen && (
        <div className={dropdown.menu} aria-label="Units" {...menuProps}>
          <button
            type="button"
            role="menuitem"
            className={dropdown.item}
            onClick={() => onChange(isMetric ? IMPERIAL : METRIC)}
          >
            Switch to {isMetric ? 'Imperial' : 'Metric'}
          </button>

          {UNIT_OPTIONS.map((group, index) => (
            <div key={group.key} role="group" aria-labelledby={`units-${group.key}`} className={styles.group}>
              {index > 0 && <hr className={dropdown.divider} />}
              <p id={`units-${group.key}`} className={dropdown.groupLabel}>
                {group.label}
              </p>
              {group.options.map((option) => {
                const checked = units[group.key] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={checked}
                    className={dropdown.item}
                    onClick={() => onChange({ ...units, [group.key]: option.value })}
                  >
                    {option.label}
                    {checked && <img src="/assets/images/icon-checkmark.svg" alt="" width="14" height="11" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
