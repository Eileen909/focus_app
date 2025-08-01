export default function PageTitle({ children, className = "" }) {
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-2xl font-light" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </h1>
    </div>
  );
}
