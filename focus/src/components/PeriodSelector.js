export default function PeriodSelector({ selectedPeriod, onPeriodChange, periods }) {
  return (
    <div className="mb-8">
      <div className="flex space-x-1 p-1 rounded-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
        {periods.map((period) => (
          <button
            key={period.key}
            onClick={() => onPeriodChange(period.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedPeriod === period.key ? 'text-white' : ''
            }`}
            style={{
              backgroundColor: selectedPeriod === period.key ? 'var(--color-accent)' : 'transparent',
              color: selectedPeriod === period.key ? 'white' : 'var(--color-text-secondary)'
            }}
          >
            {period.label}
          </button>
        ))}
      </div>
    </div>
  );
}
