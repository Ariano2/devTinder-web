const UNITS = [
  { limit: 60, divisor: 1, name: 'just now' },
  { limit: 3600, divisor: 60, name: 'm ago' },
  { limit: 86400, divisor: 3600, name: 'h ago' },
  { limit: 604800, divisor: 86400, name: 'd ago' },
];

export const timeAgo = (dateString) => {
  const seconds = (Date.now() - new Date(dateString).getTime()) / 1000;
  if (seconds < 60) return 'just now';
  for (const { limit, divisor, name } of UNITS.slice(1)) {
    if (seconds < limit) return Math.floor(seconds / divisor) + name;
  }
  return new Date(dateString).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};
