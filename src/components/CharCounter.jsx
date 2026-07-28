const CharCounter = ({ value, max, show }) => {
  if (!show) return null;
  const remaining = max - value.length;
  return (
    <span
      className={`text-xs ${remaining < 0 ? 'text-error' : 'opacity-60'}`}
    >
      {value.length}/{max}
    </span>
  );
};

export default CharCounter;
