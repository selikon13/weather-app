function toDate(value) {
  return new Date(value.length === 10 ? `${value}T00:00` : value);
}

export function formatFullDate(value) {
  return toDate(value).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatWeekday(value, style = 'short') {
  return toDate(value).toLocaleDateString('en-US', { weekday: style });
}

export function formatHour(value) {
  return toDate(value).toLocaleTimeString('en-US', { hour: 'numeric' });
}
