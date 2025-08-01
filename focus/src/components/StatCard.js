export default function StatCard({ value, label, className = "" }) {
  return (
    <div className={`p-4 rounded-lg ${className}`} style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="text-2xl font-light mb-1" style={{ color: 'var(--color-text-primary)' }}>
        {value}
      </div>
      <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
      </div>
    </div>
  );
}
