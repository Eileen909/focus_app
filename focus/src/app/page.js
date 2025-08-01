'use client';

import { useState, useEffect } from 'react';
import { Header, Button, Layout } from '../components';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Layout>
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl font-light mb-6 tracking-tight">
            <span style={{ color: 'var(--color-text-primary)' }}>Focus</span>
            <span style={{ color: 'var(--color-accent)' }}>Flow</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg mb-12 font-light" style={{ color: 'var(--color-text-secondary)' }}>
            Deep focus for students
          </p>

          {/* CTA button */}
          <Button href="/focus" size="large">
            Start Session
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
          Built for student success
        </p>
      </footer>
    </Layout>
  );
}
