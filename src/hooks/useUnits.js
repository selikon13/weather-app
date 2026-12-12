import { useCallback, useState } from 'react';
import { METRIC, UNIT_OPTIONS } from '../utils/units.js';
import { loadUnits, saveUnits } from '../utils/storage.js';

const VALID_VALUES = Object.fromEntries(
  UNIT_OPTIONS.map((group) => [group.key, group.options.map((option) => option.value)]),
);

export function useUnits() {
  const [units, setUnitsState] = useState(() => loadUnits(VALID_VALUES) ?? METRIC);

  const setUnits = useCallback((next) => {
    setUnitsState((prev) => {
      const value = typeof next === 'function' ? next(prev) : next;
      saveUnits(value);
      return value;
    });
  }, []);

  return [units, setUnits];
}
