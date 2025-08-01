export default function DurationSelector({ sessionTime, onSessionTimeChange }) {
  const durations = [25, 45, 60];

  return (
    <div className="mb-6">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {durations.map((duration) => (
          <button
            key={duration}
            onClick={() => onSessionTimeChange(duration)}
            className={`p-2 rounded-lg transition-all ${
              sessionTime === duration ? 'text-white' : ''
            }`}
            style={{
              backgroundColor: sessionTime === duration ? 'var(--color-accent)' : 'var(--color-surface)',
              color: sessionTime === duration ? 'white' : 'var(--color-text-primary)'
            }}
          >
            {duration}m
          </button>
        ))}
      </div>
    </div>
  );
}
