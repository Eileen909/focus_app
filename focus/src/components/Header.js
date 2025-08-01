import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b" style={{ borderColor: 'var(--color-border)' }}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg gradient-accent flex items-center justify-center">
            <span className="text-white font-bold">F</span>
          </div>
          <span className="text-lg font-medium" style={{ color: 'var(--color-text-primary)' }}>
            FocusFlow
          </span>
        </Link>
        
        <div className="flex items-center space-x-8">
          <Link 
            href="/dashboard" 
            className="text-sm hover:opacity-70 transition-opacity"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Dashboard
          </Link>
          <Link 
            href="/focus" 
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Focus
          </Link>
        </div>
      </nav>
    </header>
  );
}
