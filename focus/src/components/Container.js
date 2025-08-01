export default function Container({ children, className = "" }) {
  return (
    <main className={`max-w-6xl mx-auto px-6 py-8 ${className}`}>
      {children}
    </main>
  );
}
